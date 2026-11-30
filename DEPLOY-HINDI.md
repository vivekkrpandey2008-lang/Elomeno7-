# Elomeno7 — GitHub, Render aur Android install

## Project status
- Existing Express + WebSocket + PostgreSQL chat backend retained.
- Added Render Blueprint (`render.yaml`) and PWA install metadata/service worker.
- Added Home / Chats / Profile navigation, swipe transitions and long-press + drag gesture.
- Instagram connection is a safe placeholder only. Do not collect Instagram passwords.
- Google Sign-In is not wired yet; it requires a Google OAuth Client ID and server-side token verification.

## Render deployment
1. GitHub repo ko Render account se connect karo.
2. Render Dashboard → New → Blueprint, repo select karo; `render.yaml` detect hoga.
3. Render PostgreSQL database create karo, then web service ke Environment mein `DATABASE_URL` set karo.
4. Build command `npm install`, Start command `npm start`; health path `/health`.
5. Deploy complete hone ke baad `/health` check karo. WebSocket chat ko `wss://` par use karo.

## Android application
This repo now works as an installable PWA. Deploy it to HTTPS first, then Android Chrome mein site open karke menu → Install app / Add to Home screen choose karo.
A store-style APK (Trusted Web Activity) needs the final HTTPS domain, Android package ID, signing key and Digital Asset Links (`/.well-known/assetlinks.json`). Do not create/sign the final APK until the domain is fixed.

## Important backend note
The current chat protocol uses a shared room code and device slots; it is not Google-account authentication. Keep room codes private. Add proper auth and server-side authorization before using it for sensitive conversations.
