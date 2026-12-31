# PROJECT SURAVI ♥

A romantic, mobile-first New Year keepsake by **Arun**, for **Suravi**, using the supplied photographs, videos, and real Snoopy reference artwork.

## Run it

```bash
npm ci
npm run dev
```

Open **http://localhost:5173**. For a production build:

```bash
npm run build
npm run preview
```

Upload the `dist/` folder to any static host. The app uses `HashRouter`, so routes work on static hosting without a server rewrite rule.

## Separate pages

The journey is routed, not one long scrolling page:

| Route | Page |
|---|---|
| `#/` | Cinematic opening and ENTER |
| `#/envelope` | Interactive envelope |
| `#/letter` | Personal love letter |
| `#/scrapbook` | 33 Polaroids, fullscreen viewer, hidden messages |
| `#/videos` | 30 local H.264 MP4 videos, one at a time |
| `#/new-year-countdown` | Five-second countdown, crackers, red heart balloons, dancing Snoopy, and animated cake cutting |
| `#/new-year` | New Year letter and celebration |
| `#/questions` | The seven optional questions and the real Google Form link |
| `#/final` | YES/NO choice with the escalating Snoopy begging sequence |
| `#/closing` | Closing message |

## Final-page interaction

- **YES** opens the love message with Snoopy dancing and jumping, hearts, confetti, and red heart-shaped balloons.
- The first **NO** turns Snoopy's face toward Suravi and brings him into a hopeful little lean.
- The second **NO** makes him bow gently toward Suravi.
- The third **NO** brings the deep-begging pose toward her.
- The fourth **NO** hides the NO button, leaving only **YES**. Snoopy first holds a deep bow facing Suravi, then transitions to lying flat with his head beside her legs.
- The bow uses the supplied standing-Snoopy artwork in separate lower-body, upper-body/shoulder, and head/neck layers. The real artwork is mirrored around the hip so Snoopy faces Suravi; the legs stay planted while the real arms and shoulders move with the upper body. No drawn or SVG paws or replacement poses are used.
- Suravi is shown as a realistic transparent cutout beside the supplied Snoopy artwork.

## New Year celebration

The countdown displays **5, 4, 3, 2, 1** at one-second intervals. When it finishes, the page shows **Happy New Year Suravi.** with cracker bursts, confetti, red heart-shaped balloons, dancing Snoopy, and an SVG cake whose knife and cut halves are animated. The countdown can be replayed.

## Edit your content

Everything editable is in **`src/config/content.js`**: letter, New Year message, photo captions, hidden messages, questions, final message, music URL, and Google Form URL.

Photos, videos, posters, and the music track are bundled locally in `public/`, so the experience does not depend on Drive CORS or remote video links.

### Music and videos

The player has play/pause, volume, and mute controls on larger screens, with a compact play/pause control on phones. It never autoplays and pauses when a video starts. A demo track is included at `public/music/song.mp3`; replace it with your preferred song if you want a different track. Videos use native controls, correct aspect ratios, local posters, and one-at-a-time playback.

### Questionnaire and Google Forms

All seven answers are optional. A published Google Form is already configured in `src/config/content.js`, and the website shows an **Open Google Form** button. The site saves answers only on the current device when requested; it never claims that a Google submission occurred.

To use a different Google Form:

1. Create a form with the seven questions in `src/config/content.js`.
2. Copy its `viewform` link.
3. Set `VITE_GOOGLE_FORM_URL` in `.env`, or set `GOOGLE_FORM_URL` in `src/config/content.js`.
4. Rebuild. The **Open Google Form** button will then appear.

To create a form automatically, open `scripts/create_suravi_google_form.js`, paste it into a new project at https://script.google.com, run `createSuraviForm`, and approve the permissions. The execution log will show the published form link and the edit link. Then paste the published link into `VITE_GOOGLE_FORM_URL` and rebuild.

## Artwork and accessibility

`public/images/snoopy.png`, `public/images/snoopy-square.png`, `public/images/snoopy_dancing.png`, and the layered assets in `public/images/snoopy_standing_rig/` are cropped from the reference image supplied by the user. `public/images/snoopy_lying.png` is the same standing artwork arranged flat for the fourth-NO pose. `public/images/suravi-cutout.png` is a transparent cutout made from the supplied Suravi photograph. No random character artwork, generated lookalike, or drawn paws are used.

The layout supports iPhone Safari sizing, touch-friendly controls, lazy-loaded photos, local video metadata, error handling, and reduced-motion preferences. Motion is reduced when the device requests it.

## Deploy

- **Vercel / Netlify / any static host:** build with `npm run build`, then upload `dist/`.
- **Local preview:** `npm run dev` or `npm run preview`.

## Tech

React 18 · Vite 5 · React Router · Three.js / React Three Fiber · Framer Motion · local H.264 MP4 media · custom CSS and SVG animations.
