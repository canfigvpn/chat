# ROOM — Watch Together (No Sign-up P2P)

This is a browser-based peer-to-peer watch room. No user registration, passwords, API keys, or credentials are required.

## Use
1. Open the published site over HTTPS.
2. On the host device, click **Create Room**.
3. Click **Copy Invite** and send the generated room link to the people you want to invite.
4. Guests open the invite link. If the link is unavailable, paste the room ID into the field and press **Join Room**.
5. The host can select a local media file; it is sent peer-to-peer to currently connected guests (and to later guests when the host still has the file in memory). Files larger than 512 MB are blocked to avoid mobile memory exhaustion.
6. Features include synchronized play/pause, seeking, speed, subtitle/audio track selection, text chat, file sharing/downloads, and small-group voice.

## Deployment
The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml` for GitHub Pages. Enable Pages in repository Settings → Pages → Build and deployment → Source: GitHub Actions if it is not already enabled. Subsequent pushes to `main` trigger deployment. The Pages address is shown in the workflow deployment output.

## Technical / limitations
- PeerJS's public signaling service is used to establish WebRTC connections. The service is external and availability is not controlled by this repository.
- Media, chat, and file payloads travel directly between peers (with the room host relaying guest messages/files for the room). No permanent backend/database is included; chat history is only on connected devices and is not retained after the page is closed.
- The room ID/invite link is effectively a bearer invite. Anyone possessing it may attempt to join. There is no password, account, server-side moderation, or robust identity verification.
- Voice uses host-centered WebRTC and a public STUN server. No TURN relay is configured; some restrictive networks will prevent voice connectivity. The host must enter voice for the group voice hub to work.
- WebRTC voice is designed for small rooms; increasing participants substantially will degrade performance.
- Browser codecs, external URLs, embedded audio-track discovery, subtitles, and autoplay behavior vary by device/browser. HLS playback is not guaranteed in every browser.
- Local media file transfer is peer-to-peer and memory-buffered, with a 512 MB limit. Large transfers may be slow or fail on mobile browsers.
- This is not a full production backend. It is an account-free P2P prototype with no server persistence, TURN infrastructure, server-side security enforcement, or guaranteed uptime.

## Privacy
The application does not ask for registration or store chat/files on a database. PeerJS signaling is used to exchange connection information; peer-to-peer media/file transfer is intended to be direct. Share invite links only with people you trust.
