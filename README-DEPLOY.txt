SHERZ SI company site (sherz.co) — static, no build step. Pages: index, about, contact. Languages: EN / UZ / RU.

1) BEFORE YOU PUBLISH — edit assets/config.js
   contactEmail  hello@sherz.co is a PLACEHOLDER. Create it (free: Cloudflare Email Routing -> forward to your Gmail) or change it.
   founderName   shown in config only; the About page text is in assets/i18n-*.js
   appUrl        https://sherz.si
   formEndpoint  optional (Formspree / Web3Forms URL). Empty = the contact form opens the visitor's email app.

2) PUSH TO sherzodovich63/sherz-site  (Windows cmd, in your sherz-site folder)
   Copy EVERYTHING from this folder into the repo root, replacing the old files. Then delete the old icon:
     del assets\sherz-icon.svg
   Then:
     git add -A
     git commit -m "Rebuild site as SHERZ SI"
     git push
   Hard-reload sherz.co (Ctrl+Shift+R). Favicons are cached hard: if the old icon still shows, close the tab and reopen.

3) WHERE THE TEXT LIVES
   Words:        assets/i18n-en.js, assets/i18n-uz.js, assets/i18n-ru.js  (same keys in all three)
   Look:         assets/style.css
   Brand icon:   assets/sherz-mark.svg (gradient), assets/sherz-mark-white.svg, assets/favicon.svg + favicon-32.png, apple-touch-icon.png, icon-512.png, ../favicon.ico
   Share image:  assets/og-image.png (1200x630, used when the link is shared)

4) STILL NEEDED BEFORE GOOGLE PLAY: a public privacy-policy page (Play requires one). Easy to add as a 4th page.
