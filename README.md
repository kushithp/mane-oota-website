# Mane Oota website (React + Vite)

## Run locally (VS Code)
1. Install Node.js 18+ from nodejs.org.
2. Open this folder in VS Code (File > Open Folder), then Terminal > New Terminal.
3. `npm install`
4. `npm run dev` and open the address shown (usually http://localhost:5173).
5. `npm run build` creates the `dist/` folder to upload to any web host.

## Add the phone number and details
Edit `src/config.js`: `phone` (e.g. '+919876543210'), `phoneDisplay`, `hours`, `social`, `designer`.
Empty values show as [PLACEHOLDERS].

## Add menu prices
Edit `PRICES` in `src/data.js`, e.g. `'Neer Dosa':'₹60'`. Names must match the menu exactly.

## Replace photographs
1. Copy photos into `public/images/` (JPG, ideally under 300 KB each).
2. In `src/data.js` set `PHOTOS` (menu categories) and `photo` in `GALLERY`, e.g. `"Breakfast":"/images/breakfast.jpg"`.
Use real photos of Mane Oota food; the built-in images are placeholder drawings.

## Structure
src/App.jsx (sections) · src/components.jsx (Header, Loader, Lightbox, Reveal) · src/data.js · src/config.js · src/styles.css · src/art.json (folk-art SVGs)
