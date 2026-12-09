# CYD Content Factory

A code-driven video pipeline that produces vertical short-form videos (9:16, for Reels, TikTok, and Shorts) for **CYD STUDIO**, a costume and cosplay production workshop in Jakarta, Indonesia. Scripts, scenes, animation, voice-over, and captions are defined in code and rendered in batches, so one person can publish consistently without hand-editing every video.

> Source shown for portfolio purposes. API keys are never stored in this repository.

![Storyboard overview of five rendered shorts](docs/screenshots/storyboard-overview.jpg)

## What it produces

1. **Animated explainer shorts.** The "Tahukah Kamu?" ("Did you know?") series, with five topics included: why the sky is blue, how airplanes fly, microwaves, refrigerators, and ABS brakes. Every scene is a vector animation built in React. Each script stores its factual claims with source links (NASA, Britannica, Wikipedia) so the content can be checked before publishing.
2. **Workshop footage edits.** Behind-the-scenes videos from real workshop footage, built from an edit decision list (`edl.json`): clip cuts, playback speed, voice-over, background music, text overlays, timed captions, an end card, and an `.srt` subtitle file.

## Pipeline

```
script (src/scripts.ts, edl.json)
   -> voice-over (ElevenLabs or Azure Speech, optional)
   -> Remotion compositions (React)
   -> FFmpeg clip prep + H.264 render (1080x1920, 30 fps)
   -> MP4 + thumbnail + subtitles
```

| File | Purpose |
| --- | --- |
| `src/Short.tsx`, `src/Storyboard.tsx`, `src/Visuals.tsx`, `src/Anims.tsx`, `src/AnimKit.tsx` | Explainer layout, scene timing, illustrations, and animation helpers |
| `src/topics/*.tsx` | Per-topic animated scenes |
| `src/FootageEdit.tsx` | Composition for workshop-footage edits |
| `tk-produce.mjs` | Batch producer for the explainer series (voice-over, render, thumbnail, copy to a final folder) |
| `render-footage.mjs` | Cuts the source footage with FFmpeg and renders a footage edit from `edl.json` and `captions.json` |
| `cf-run.mjs`, `render.mjs` | Job runner and simple render entry points |
| `preview.mjs`, `anim-preview.mjs` | Render still frames per scene for quick review |
| `vo-el.mjs` | Scene-by-scene voice-over generation |

## Tech stack

Remotion 4, React 19, TypeScript, Node.js, FFmpeg (bundled with Remotion), ElevenLabs and Azure Speech text-to-speech (optional).

## Running locally

Requirements: Node.js 20+ on Windows. Remotion downloads a headless Chrome on first render.

```bash
npm ci
npm run studio                 # interactive Remotion Studio
node preview.mjs tk02          # render still frames for one topic into preview/
node tk-produce.mjs --no-voice # render the series without voice-over
```

Voice-over is optional. To enable it, create your own config files outside the repository: `~/.cyd/elevenlabs.json` (`key`, `voice_id`) or `~/.cyd/azure-speech.json`. Output folders can be changed with the `CYD_CONTENT_ROOT` and `CYD_FINAL_DIR` environment variables.

## Verification

- `npx tsc --noEmit` passes.
- `node preview.mjs tk02` renders all six scenes of the airplane topic from a clean checkout.

There are no automated tests. Output is reviewed visually through still previews and contact sheets.

## Status

Used internally at CYD STUDIO for social-media content production.

## Author

**Rian Cahyadi**, founder of CYD STUDIO.

## License

Copyright (c) 2026 Rian Cahyadi. All rights reserved. See [LICENSE](LICENSE). Remotion is used under its own license terms.
