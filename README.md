# LYNX Music Ownership dApp

Core application for blockchain-backed music ownership, creator minting, and portfolio analytics.

## Ownership

- Major collaborator and code owner: LegendarySumit
- Code ownership rules are defined in .github/CODEOWNERS

## dApp Structure

```text
lynx-music-dapp/
|- backend/
|  |- controllers/
|  |- routes/
|  |- index.js
|- blockchain/
|  |- contracts/
|  |- scripts/
|  |- test/
|  |- hardhat.config.js
|- frontend/
|  |- index.html
|  |- upload.html
|  |- js/
|  |- css/
|- README.md
```

## Features

- Creator Studio for minting tracks
- Marketplace browsing and save-to-vault actions
- Upload history, saved items, and playlists
- Music Analysis dashboard with charts and KPI cards
- MetaMask-ready wallet flow and ownership-first UX

## Use Cases

- Mint and track music ownership metadata
- Manage personal music assets and curated playlists
- Monitor portfolio spend and acquisition trends

## Setup

1. Backend

```bash
cd backend
npm install
npm start
```

2. Blockchain

```bash
cd blockchain
npm install
npm run compile
npm test
```

3. Frontend

```bash
cd frontend
npm install
npm start
```

## Environment Variables

Backend .env

```env
PORT=5000
CORS_ORIGIN=http://localhost:3000
IPFS_URL=https://ipfs.infura.io:5001
```

Blockchain .env

```env
PRIVATE_KEY=your_private_key
INFURA_URL=your_rpc_url
```

## Backend API

- GET /health
- GET /api/music/metadata
- GET /api/music/metadata/:id
- POST /api/music/upload
- PUT /api/music/metadata/:id
- DELETE /api/music/metadata/:id

## Security

- Never commit private keys, API tokens, or wallet seed phrases
- Keep credentials in .env files or secure secret managers
- Rotate and revoke any exposed credential immediately

## License

MIT

