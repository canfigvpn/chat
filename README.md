# ROOM — Watch Together (P2P / no sign-up)

ROOM is a free static-first watch-party web app. No account, signup, API key or server purchase is required for the initial version.

## Current features
- Create/join rooms via invite URL or room ID (PeerJS/WebRTC P2P).
- Host-led video sync (play/pause/seek/rate and periodic sync), local video selection and direct URL.
- Chat, subtitles, external audio, file sharing and small-room voice prototype.
- Persian RTL responsive UI; GitHub Pages hosting; PWA install/cache shell.
- Runtime libraries are downloaded by GitHub Actions at pinned versions and included in deployed artifact under local vendor paths. No CDN runtime dependency.

## Publish
GitHub Actions downloads pinned vendor assets, checks required files and deploys Pages on push to main. In Settings → Pages choose GitHub Actions as source if needed.

## Limitations
- GitHub Pages hosts static files only. No permanent chat history, database, server-side moderation or identity verification.
- PeerJS public signaling is external; payloads are WebRTC P2P where network conditions permit. TURN relay is not configured; voice may fail on restrictive networks.
- Invite links act as bearer access. Share only with trusted people.
- File transfers are memory-buffered and have a conservative 512 MB limit; mobile/browser constraints apply.
- Browser codec and HLS support vary. HLS.js is included locally in deployment; current player migration remains staged.
- This is an evolving V1, not production large-room infrastructure. SFU/TURN would require separate services/cost.

## Local development
Serve over localhost/HTTPS (service workers and microphone permissions require a secure context). Vendor files are generated in CI; download the same pinned files into vendor for local testing.

## Privacy
No registration. Name is stored locally in browser storage. Chat/files/media are not stored on a project server. PeerJS public signaling exchanges connection details. Avoid sharing invite links publicly.
