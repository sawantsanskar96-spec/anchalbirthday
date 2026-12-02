# Aanchalll's Little Universe 🌷
A pink lily scrapbook birthday website. Plain HTML, CSS and JavaScript, no backend.

## Edit content
Everything lives in the `CONFIG` object at the top of `script.js`.
- **Photos:** each room has a `photos` list. Change the `src`, `cap` (caption), and for the timeline `date`/`title`. Put the files in `assets/photos/` (lily photo in `assets/flowers/`). Missing photos show a pretty placeholder. Total slots: 15.
- **Questions:** edit `CONFIG.quest`. `answer` is the number of the correct option, starting at 0.
- **Messages:** edit `CONFIG.letter` (one line per paragraph), room intros, `notes` and `cards`. The title and signature are in `index.html` / `.sign`.
- **Music:** add `assets/music/background.mp3`. **Voice recording:** add `assets/audio/birthday-voice.mp3`. Nothing autoplays. Tap the ♪ button for music, and the player in the letter for your voice.
- **Reset progress while testing:** run `localStorage.clear()` in the browser console.

## Run locally
Double-click `index.html`, or run `python3 -m http.server` and open http://localhost:8000.

## Deploy on GitHub Pages
1. Create a GitHub repository and upload all files (keep the `assets` folder).
2. Go to Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
