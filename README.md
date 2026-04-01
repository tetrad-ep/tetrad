# Tarot EP Card Game

This project is a lightweight web game for your EP release. Fans choose one card from a tarot deck, then the site reveals the matching single with text and audio.

## Why this stack

This is built in plain `HTML`, `CSS`, and `JavaScript`.

That is the best fit here because:

- it runs directly in any browser
- it needs no backend
- it is easy to host for free
- it is simple to edit later when your final EP assets are ready

## Files to edit

- `script.js`: replace the four tarot cards, track names, descriptions, and audio filenames
- `styles.css`: adjust the colors, typography, and layout
- `index.html`: change the title, intro copy, and button text if needed

## Add your music

Create this folder:

`assets/audio/`

Then place your audio previews there, for example:

- `assets/audio/the-moon.mp3`
- `assets/audio/death.mp3`
- `assets/audio/the-star.mp3`
- `assets/audio/the-fool.mp3`

The site will automatically use those files when the filenames match the values in `script.js`.

## Free hosting

Best free option for this project:

- `GitHub Pages`: easiest if you are fine storing the code in a GitHub repo

Also good:

- `Cloudflare Pages`: excellent performance and easy drag-and-drop deploys from Git or direct upload
- `Netlify`: simple free deploys for static sites

## Local preview

You can open `index.html` directly in a browser, but audio behaves more reliably through a local web server.

If you want, I can next:

1. swap in your real four tarot cards and track names
2. add your EP branding and cover art
3. prepare this folder for GitHub Pages deployment
