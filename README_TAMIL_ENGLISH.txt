CDPA PWA PACKAGE – ANDROID INSTALLABLE WEB APP

Files:
- index.html: current supplied CDPA website with PWA metadata, install prompt, and service-worker registration.
- manifest.webmanifest: app name, colors, display mode, and icons.
- service-worker.js: network-first navigation fallback and safe static asset caching. Supabase API/auth/storage/function/realtime requests are intentionally NOT cached.
- icons/: generated from the CDPA emblem embedded in the supplied HTML.

DEPLOYMENT (GitHub Pages/custom domain):
1. Back up the currently deployed index.html.
2. Upload this package's index.html to the same website root, replacing the existing index.html only after testing in a staging copy.
3. Upload manifest.webmanifest and service-worker.js to the website root (same level as index.html).
4. Upload the complete icons folder so URLs /icons/icon-192.png, /icons/icon-512.png, and /icons/icon-maskable-512.png work.
5. Keep HTTPS enabled and ensure service-worker.js is served from the domain root with JavaScript MIME type.
6. Open https://chennaidistrictpowerlifting.in/ in Chrome on Android. Use Chrome menu > Install app (or Add to Home screen, depending on Chrome version).

IMPORTANT LIMITATIONS / SAFETY:
- This is PWA packaging only; it does not add a new authentication system or make public content private. Existing Supabase login and role-based authorization remain responsible for member/admin/referee access.
- Public home and public sections remain visible. Protect private records and actions in Supabase RLS/RPC/Edge Functions, not merely by hiding HTML sections.
- Offline support is limited to the website shell. Member data, OTP, Supabase calls, and private records require network and are never cached by this service worker.
- Before production deployment, test login, registration, OTP, referee, admin, nominations, live results, and certificate workflows on a staging URL.
- The supplied source is titled “ID Card Layout Test Copy”; confirm it is the intended current production version before replacing the live index.html.
