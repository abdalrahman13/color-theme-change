# Color Theme Switcher

Click one of the four color swatches and the large panel takes that color. The choice is saved in `localStorage`, so it is still there after a reload, and the selected swatch stays highlighted.

## Tech

- HTML, CSS and vanilla JavaScript
- Bootstrap CSS for base styling

## Run locally

Open `index.html` in a browser. There is no build step.

## Live demo

https://color-theme-change.vercel.app/

## Notes

- The script reads each swatch's computed background color from the CSS instead of repeating the hex values in JavaScript.
- `js/bootstrap.bundle.min.js` is in the repo but the page does not load it.
