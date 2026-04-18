# Duulinio Nebius Study App

A lightweight Duolingo-style web app for studying Nebius terminology and practicing Xodex quiz content.

## Highlights

- **Duulinio-style Study Map**: guided modules from core concepts to Nebius 2026 themes.
- **Dyslexia-friendly controls**:
  - adjustable text size
  - line spacing
  - letter spacing
  - font toggles (Lexend, Atkinson Hyperlegible, OpenDyslexic fallback)
- **Read-aloud support** using browser Speech Synthesis API.
- **Pronunciation practice** with chunked syllable cues and phonetic guides.
- **Xodex Quiz Bank** with **47 questions** and category/difficulty metadata.
- **CSV / TSV export** for importing quiz material.

## Run

No build required.

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Structure

- `index.html` - app layout and interaction controls
- `styles.css` - accessibility-focused visual system
- `app.js` - study data, quiz engine, speech controls, and downloads

## Browser notes

- Read-aloud requires a browser with `window.speechSynthesis` support.
- Voice quality and pronunciation vary by installed system voices.
