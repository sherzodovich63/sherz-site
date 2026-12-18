SHERZ CO company site (sherz.co) - static, no build step. Pages: index, about (incl. #investors), contact. Languages: EN / UZ / RU.

REPLACE in your sherz-site repo (Windows cmd, inside the sherz-site folder):
  Copy EVERYTHING from this folder into the repo root, overwriting. Brand icon = the SVG you supplied (path data untouched, only the viewBox is cropped). Afterwards run: del assets\sherz-icon-light.svg
  Then:
    git add -A
    git commit -m "Redesign sherz.co as SHERZ CO company site"
    git push

Text lives in assets/i18n-en.js, i18n-uz.js, i18n-ru.js (same keys). Look: assets/style.css. Email/app URL: assets/config.js.
