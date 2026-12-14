SHERZ company site — 3 static pages (index, about, contact), EN / UZ / RU. No build step.

BEFORE YOU PUBLISH — edit assets/config.js
  appUrl        https://sherz.si (already set)
  contactEmail  hello@sherz.co is a PLACEHOLDER. Create it (free: Cloudflare Email Routing -> forward to your Gmail) or change it.
  formEndpoint  optional. Paste a Formspree / Web3Forms URL to send messages without the visitor's email app. Empty = the form opens the visitor's email app.

HOSTING (pick one, all free)
  Cloudflare Pages: Workers & Pages -> Create -> Pages -> Upload assets -> upload this folder -> Custom domains -> add sherz.co and www.sherz.co
  GitHub Pages:     put these files in a new repo -> Settings -> Pages -> custom domain sherz.co
  Render Static Site: new Static Site from a repo with these files, publish dir "." -> Custom domains

DOMAIN ORDER (so nothing breaks)
  1. Get the app working on sherz.si first (Render -> sherz-ai service -> Custom Domains -> add sherz.si; set up DNS).
  2. Update the app for the new domain (see list below).
  3. Only then remove sherz.co / www.sherz.co from the sherz-ai Render service and point them at the company site.

APP CHECKLIST FOR THE NEW DOMAIN sherz.si
  - Google Cloud Console -> OAuth client: add https://sherz.si (JavaScript origin) and the redirect URI https://sherz.si/<your callback path>
  - Render env: CORS_ORIGIN (include https://sherz.si), any APP_URL / public URL variables, SHERZ_API_URL for the mobile app -> https://sherz.si
  - Capacitor / mobile config: server url -> https://sherz.si, then rebuild the app
  - Browser storage is per domain: people who used sherz.co will have to sign in again on sherz.si (guest chats on the old domain do not move).
    Optional: keep sherz.co redirecting to sherz.si for a while, but then the company site would need a different address (e.g. company.sherz.si or about.sherz.si).

STILL NEEDED BEFORE GOOGLE PLAY: a privacy policy page at a public URL (Play requires one). Easy to add as a 4th page later.
