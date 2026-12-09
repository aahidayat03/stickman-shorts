import { spawn } from 'node:child_process';
import { open, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const width = 1080;
const height = 1920;
const fps = 30;
const sampleRate = 24000;
const browserOrigin = 'http://127.0.0.1:31783/';

export class ProjectError extends Error {}

async function loadProject(page, project) {
    const projectStatus = page.locator('#projectTransferStatus');
    await page.locator('#openProject').setInputFiles({
        name: 'proyek.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify(project)),
    });
    await page.waitForFunction(() => {
        const status = document.getElementById('projectTransferStatus').textContent;
        return /^Proyek (dibuka|tidak dibuka)/.test(status);
    });

    const status = await projectStatus.textContent();
    if (!status.startsWith('Proyek dibuka.')) throw new ProjectError(status);

    const details = await page.evaluate(() => ({
        duration: window.TOT,
        hasAudio: SpeechTrack.has() || SoundEffects.has(),
        error: document.getElementById('err').textContent,
    }));
    if (details.error) throw new ProjectError(details.error);
    if (!(details.duration > 0 && details.duration <= 120)) {
        throw new ProjectError('Durasi video untuk render server harus lebih dari 0 dan maksimal 120 detik.');
    }
    return details;
}

async function mixAudio(page, path, frames) {
    const samples = Math.round(frames / fps * sampleRate);
    const file = await open(path, 'wx');
    try {
        for (let start = 0; start < samples; start += sampleRate) {
            const length = Math.min(sampleRate, samples - start);
            const encoded = await page.evaluate(({ start, length }) => {
                const block = SpeechTrack.mixedBlock(start, length);
                const bytes = new Uint8Array(block.buffer);
                let raw = '';
                for (let offset = 0; offset < bytes.length; offset += 8192) {
                    raw += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
                }
                return btoa(raw);
            }, { start, length });
            await file.writeFile(Buffer.from(encoded, 'base64'));
        }
    } finally {
        await file.close();
    }
}

function startEncoder(outputPath, audioPath) {
    const args = ['-hide_banner', '-loglevel', 'error', '-nostdin',
        '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', 'pipe:0'];
    if (audioPath) args.push('-f', 'f32le', '-ar', String(sampleRate), '-ac', '1', '-i', audioPath);
    args.push('-map', '0:v:0', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p');
    if (audioPath) args.push('-map', '1:a:0', '-c:a', 'aac', '-b:a', '96k', '-shortest');
    args.push('-movflags', '+faststart', outputPath);

    const process = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'pipe'] });
    let stderr = '';
    process.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-4000); });
    process.stdin.on('error', () => {});
    const done = new Promise((resolve, reject) => {
        process.once('error', reject);
        process.once('close', code => {
            if (code === 0) resolve();
            else reject(new Error(stderr.trim() || 'FFmpeg berhenti sebelum video selesai.'));
        });
    });
    done.catch(() => {});
    return { process, done };
}

function writeFrame(stream, buffer) {
    return new Promise((resolve, reject) => {
        stream.write(buffer, error => error ? reject(error) : resolve());
    });
}

export async function renderVideo({ html, project, directory, onProgress }) {
    const outputPath = join(directory, 'video.mp4');
    const audioPath = join(directory, 'audio.f32');
    const sandbox = process.env.CHROMIUM_SANDBOX !== '0';
    const browser = await chromium.launch({
        executablePath: process.env.CHROMIUM_PATH || undefined,
        chromiumSandbox: sandbox,
        args: ['--disable-dev-shm-usage'],
    });
    let encoder;
    const deadline = setTimeout(() => {
        encoder?.process.kill('SIGKILL');
        void browser.close().catch(() => {});
    }, 20 * 60 * 1000);

    try {
        const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
        await page.route('**/*', route => route.request().url() === browserOrigin
            ? route.fulfill({ body: html, contentType: 'text/html; charset=utf-8' })
            : route.abort());
        await page.goto(browserOrigin);
        const { duration, hasAudio } = await loadProject(page, project);
        const frames = Math.ceil(duration * fps - 1e-8);

        if (hasAudio) await mixAudio(page, audioPath, frames);
        await page.evaluate(() => {
            const svg = document.getElementById('sv');
            document.body.appendChild(svg);
            svg.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647';
            document.documentElement.style.overflow = 'hidden';
            window.play = false;
        });

        const session = await page.context().newCDPSession(page);
        encoder = startEncoder(outputPath, hasAudio ? audioPath : null);
        for (let index = 0; index < frames; index++) {
            await page.evaluate(time => window.frame(time), index / fps);
            const shot = await session.send('Page.captureScreenshot', { format: 'png', fromSurface: true });
            await writeFrame(encoder.process.stdin, Buffer.from(shot.data, 'base64'));
            onProgress(Math.min(99, Math.round((index + 1) * 100 / frames)));
        }
        encoder.process.stdin.end();
        await encoder.done;
        return { path: outputPath, duration, width, height, fps };
    } finally {
        clearTimeout(deadline);
        if (encoder) {
            if (encoder.process.exitCode === null) encoder.process.kill('SIGKILL');
            await encoder.done.catch(() => {});
        }
        await browser.close().catch(() => {});
        await rm(audioPath, { force: true });
    }
}
