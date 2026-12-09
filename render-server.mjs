import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { pipeline } from 'node:stream/promises';
import { ProjectError, renderVideo } from './render-video.mjs';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const maxUpload = 13 * 1024 * 1024;
const retention = 60 * 60 * 1000;
const maxQueue = 4;
const renderUsername = process.env.RENDER_USERNAME || 'admin';
const renderPassword = process.env.RENDER_PASSWORD;
if (process.env.REQUIRE_RENDER_LOGIN === '1' && !renderPassword) {
    throw new Error('Isi RENDER_PASSWORD di pengaturan hosting sebelum membuka layanan render.');
}
const expectedLogin = renderPassword ? digest(`${renderUsername}:${renderPassword}`) : null;
const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const web = html.replace('<html lang="id">', '<html lang="id" data-render-server>');
const jobs = new Map();
const queue = [];
let occupied = false;

function digest(value) {
    return createHash('sha256').update(value).digest();
}

function allowsRequest(request) {
    if (!expectedLogin) return true;
    const match = /^Basic ([a-z0-9+/=]+)$/i.exec(request.headers.authorization || '');
    return !!match && timingSafeEqual(expectedLogin, digest(Buffer.from(match[1], 'base64')));
}

function respond(response, status, data) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
    });
    response.end(JSON.stringify(data));
}

class RequestError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

async function readProject(request) {
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] || '')) {
        throw new RequestError(415, 'Kirim proyek dalam format JSON.');
    }
    if (Number(request.headers['content-length']) > maxUpload) {
        throw new RequestError(413, 'File proyek melebihi 13 MB.');
    }
    const chunks = [];
    let bytes = 0;
    for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        bytes += chunk.length;
        if (bytes > maxUpload) throw new RequestError(413, 'File proyek melebihi 13 MB.');
        chunks.push(chunk);
    }
    let value;
    try { value = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
    catch { throw new RequestError(400, 'File proyek tidak dapat dibaca.'); }

    if (value?.kind !== 'stickman-shorts-project' || value.version !== 1 ||
        typeof value.script !== 'string' || !value.script.trim() ||
        value.script.length > 100000 || value.script.split(/\r?\n/).length > 200) {
        throw new RequestError(422, 'Isi naskah Stickman yang valid sebelum memulai render.');
    }
    return value;
}

async function renderNext() {
    if (occupied || !queue.length) return;
    occupied = true;
    const { job, project } = queue.shift();
    job.status = 'rendering';
    try {
        job.directory = await mkdtemp(join(tmpdir(), 'stickman-render-'));
        job.video = await renderVideo({
            html,
            project,
            directory: job.directory,
            onProgress: progress => { job.progress = progress; },
        });
        job.status = 'ready';
        job.progress = 100;
    } catch (error) {
        job.status = 'failed';
        job.error = error instanceof ProjectError ? error.message : 'Render server gagal. Coba ulang dari panel ekspor.';
        if (!(error instanceof ProjectError)) console.error('Render gagal:', error.message);
        if (job.directory) await rm(job.directory, { recursive: true, force: true });
    } finally {
        job.expires = Date.now() + retention;
        occupied = false;
        void renderNext();
    }
}

function jobStatus(job) {
    const ready = job.status === 'ready';
    return {
        id: job.id, status: job.status, progress: job.progress,
        ...(job.error ? { error: job.error } : {}),
        ...(ready ? { download: `/api/render/${job.id}/video`, expires: job.expires } : {}),
    };
}

async function handle(request, response) {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (request.method === 'GET' && path === '/healthz') {
        return respond(response, 200, { status: 'ok' });
    }
    if (!allowsRequest(request)) {
        response.setHeader('WWW-Authenticate', 'Basic realm="Stickman Render", charset="UTF-8"');
        return respond(response, 401, { error: 'Masuk untuk membuka layanan render.' });
    }
    if (request.method === 'GET' && (path === '/' || path === '/index.html')) {
        response.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
        });
        response.end(web);
        return;
    }
    if (request.method === 'POST' && path === '/api/render') {
        if (request.headers['sec-fetch-site'] === 'cross-site') {
            throw new RequestError(403, 'Mulai render dari halaman aplikasi.');
        }
        if (queue.length >= maxQueue) throw new RequestError(429, 'Antrean render penuh. Coba lagi sebentar.');
        const project = await readProject(request);
        if (queue.length >= maxQueue) throw new RequestError(429, 'Antrean render penuh. Coba lagi sebentar.');
        const id = randomBytes(16).toString('hex');
        const job = { id, status: 'queued', progress: 0 };
        jobs.set(id, job);
        queue.push({ job, project });
        respond(response, 202, jobStatus(job));
        void renderNext();
        return;
    }

    const route = /^\/api\/render\/([a-f0-9]{32})(\/video)?$/.exec(path);
    if (request.method !== 'GET' || !route) throw new RequestError(404, 'Halaman tidak ditemukan.');
    const job = jobs.get(route[1]);
    if (!job || job.expires && job.expires <= Date.now()) {
        throw new RequestError(404, 'Hasil render sudah tidak tersedia. Mulai render ulang.');
    }
    if (!route[2]) return respond(response, 200, jobStatus(job));
    if (job.status !== 'ready') throw new RequestError(409, 'Video belum siap diunduh.');

    const { size } = await stat(job.video.path);
    response.writeHead(200, {
        'Content-Type': 'video/mp4',
        'Content-Disposition': 'attachment; filename="stickman-full-hd.mp4"',
        'Content-Length': size,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
    });
    await pipeline(createReadStream(job.video.path), response);
}

const server = createServer((request, response) => {
    handle(request, response).catch(error => {
        if (response.headersSent) return response.destroy();
        if (!(error instanceof RequestError)) console.error(error.message);
        respond(response, error.status || 500, { error: error.status ? error.message : 'Server render belum bisa merespons.' });
    });
});

setInterval(() => {
    for (const [id, job] of jobs) {
        if (!job.expires || job.expires > Date.now()) continue;
        jobs.delete(id);
        if (job.directory) void rm(job.directory, { recursive: true, force: true }).catch(console.error);
    }
}, 60000).unref();

server.listen(port, host, () => console.log(`Stickman Render mendengarkan di ${host}:${port}`));
