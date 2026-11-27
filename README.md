# Rajarshi Portfolio — React + Vite

Converted from the supplied static portfolio package. The public portfolio is mounted by a React application and bundled with Vite; the original Firebase admin dashboard is preserved at `/admin` as a static page.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
Vite outputs the deployable website to `dist/`.

## Deploy to Vercel via GitHub
1. Create a GitHub repository and upload/push the contents of this project folder (not the outer ZIP).
2. In Vercel, choose **Add New → Project** and import that GitHub repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click Deploy. The included `vercel.json` maps `/admin` to the preserved admin page.

## Firebase admin setup (optional)
The admin dashboard requires a real Firebase web app configuration. Edit `public/firebase-config.js` and replace all placeholder values with the exact Firebase Web App config from Firebase Console. Configure Email/Password Authentication, Firestore, Storage, and publish the rules in `firestore.rules` and `storage.rules` after replacing `REPLACE_WITH_YOUR_ADMIN_UID` with the authorized admin UID. Never add service-account credentials or private keys to this frontend repository.

If Firebase is not configured, the public portfolio still works; the admin dashboard will show its configuration notice. Firebase web config is public client configuration; enforce access through Firebase security rules.

## Notes
- Original styles and portfolio content are retained.
- The contact form uses `mailto:` and opens the visitor's email application; it does not send messages through a server.
- Remote Google Fonts and Unsplash images require an internet connection.
- Review starter project descriptions and profile details before publishing to ensure they accurately reflect the portfolio owner.
