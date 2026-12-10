# Ranthambore Safariz

Ultra-luxury single-page site for Ranthambore Safariz — private Ranthambore jungle safari assistance with a focus on Core Zones 1–5.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this repo to GitHub.
2. In Cloudflare Pages, choose **Create a project → Connect to Git** and select the repo.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add a custom domain (e.g. `ranthamboresafariz.com`) in the Pages project settings.
5. Caching and basic security headers ship from `public/_headers`.

## Required assets (upload to /public after deploy)

| File | Purpose | Suggested spec |
| --- | --- | --- |
| `/public/logo.png` | Transparent gold logo (tiger, fort, tree, wordmark, paw) | PNG with alpha, ~1024px wide, < 300 KB |
| `/public/ranthambore-tiger.mp4` | Hero background video | H.264 MP4, 1920x1080, 8–12 s loop-friendly, no audio track, `-movflags +faststart`, 2–3 Mbps, under 6–8 MB |
| `/public/hero-poster.jpg` | Hero poster shown before/during video load | 1920x1080 JPEG under 200 KB |
| `/public/jungle-ambience.mp3` | Ambient jungle loop (opt-in sound toggle) | MP3 128 kbps, seamless 60–120 s loop, under 2.5 MB |

All four files are optional at runtime: if any is missing, the site degrades gracefully (text wordmark, CSS gradient hero, sound toggle shows unavailable).

### ffmpeg encoding hints

```bash
# Hero video (no audio, faststart, loop-friendly)
ffmpeg -i input.mov -vf "scale=1920:1080" -c:v libx264 -crf 22 \
  -pix_fmt yuv420p -an -movflags +faststart ranthambore-tiger.mp4

# Ambient loop
ffmpeg -i ambience.wav -codec:a libmp3lame -b:a 128k jungle-ambience.mp3
```
