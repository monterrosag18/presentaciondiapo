# B612 Story Intro

A cinematic story-style intro for presenting Riwi x B612 / IntegraPro in English.

## Run

```bash
pnpm install
pnpm run dev
```

Local URL:

```text
http://127.0.0.1:5174/
```

## Edit The Story

- `src/story.ts`: chapters, voice-over text, speaker notes, and metric bindings.
- `public/story-images/`: generated 3D images for each scene.
- `public/videos/presentacion.mp4`: Riwi video used in the story intro.
- `docs/intro-script.md`: speaker script for rehearsal.
- `docs/hook-pitch-intro.md`: separate spoken intro pitch for the presenter.

## Real Data

The app uses `VITE_B612_API_URL=/api`, and Vite proxies `/api` to `http://127.0.0.1:5080`.
For production data, create a local `.env` with:

```text
VITE_B612_API_URL=https://b612api.bytecore.tech/api/v1
```

If the B612 API is available, selected chapters show live product metrics.

## Controls

- Right arrow / space: next chapter.
- Left arrow: previous chapter.
- `N`: toggle speaker notes.
- `F`: full screen.
