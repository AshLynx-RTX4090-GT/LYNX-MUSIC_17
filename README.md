<div align="center">

<img src="https://github.com/user-attachments/assets/6a4c5ae1-2cd2-4b86-a25e-9e0a8d2ccdc7" alt="Ayanokoji Kiyotaka" width="400" style="border-radius: 12px; margin-bottom: 20px;" />
  
<div align="center">

# 🎧 LYNX-MUSIC-OWNERSHIP_17

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=Secure,+Transparent,+Decentralized+Audio;Empowering+Creators+Globally;Verifiable+Blockchain+Technology" alt="Typing SVG" />
  
<div align="center">

# 🎧 LYNX-MUSIC-OWNERSHIP_17

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=Secure,+Transparent,+Decentralized+Audio;Empowering+Creators+Globally;Verifiable+Blockchain+Technology" alt="Typing SVG" />
</a>

<div style="display: flex; justify-content: center; align-items: center; border-radius: 12px; padding: 4px; background: linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3); width: 80%; max-width: 600px; margin: 20px auto;">
    <div style="background: #0d1117; border-radius: 10px; overflow: hidden; display: flex; width: 100%; height: 100%;">
        <img src="./images/solo-leveling-sololeveling.gif" alt="Solo Leveling Gif" style="display: block; width: 100%; height: auto;" />
    </div>
</div>
<p align="center" style="max-width: 800px; margin: 0 auto;">
  We are dedicated to providing a secure 🔒, transparent 🌐, and decentralized 🔗 platform for artists and listeners alike. ✨ Our platform empowers creators by giving them complete control 🎛️ over their audio distribution, 💖 and allows fans to directly support the music they love through verifiable blockchain technology 🪙.
</p>
<br/>

<p align="center">
  <img src="https://img.shields.io/badge/REACT-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/NODE.JS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/WEB3.JS-F16822?style=for-the-badge&logo=web3dotjs&logoColor=white" alt="Web3.js" />
  <img src="https://img.shields.io/badge/SOLIDITY-363636?style=for-the-badge&logo=solidity&logoColor=white" alt="Solidity" />
  <img src="https://img.shields.io/badge/TAILWIND-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=black" alt="Tailwind" />
</p>

<p align="center">
  <i>Decentralized Distribution • Artist Empowerment • Transparent Royalties • Verifiable Ownership</i>
</p>

<p align="center">
  <a href="#live-demo">Live Demo</a> •
  <a href="#features">Features</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#smart-contracts">Smart Contracts</a>
</p>

</div>

## 📖 About

LYNX Music Ownership is a Web3-focused music platform designed to help artists publish and protect digital music assets through transparent blockchain-backed ownership flows. The platform combines a modern frontend interface, a Node.js/Express backend API, and a Hardhat/Solidity smart contract layer.

The project is structured around real creator and collector workflows: mint tracks, manage rights-aware metadata, organize saved assets, and monitor portfolio activity through analytics dashboards. It is built to be practical for demos, portfolio showcases, and iterative Web3 product development.

This repository also emphasizes responsible collaboration and secure development practices, including code ownership enforcement, environment-based credential management, and clean project organization for multi-module development.

---

## ✨ Features

- ✅ Creator Studio for minting and track metadata workflows
- ✅ Wallet-ready interaction flow with MetaMask support
- ✅ Marketplace browsing and save-to-vault behavior
- ✅ Upload History, Saved Items, and playlist management
- ✅ Music Analysis dashboard with KPI cards, activity charts, and session timer
- ✅ Backend metadata CRUD routes for music records
- ✅ Hardhat-based smart contract compile, test, and deploy scripts
- ✅ Ownership governance via CODEOWNERS (AshLynx-RTX4090-GT, LegendarySumit)

---

## 🛠️ Tech Stack

| Layer | Technologies | Purpose |
|---|---|---|
| Frontend | HTML5, CSS3, JavaScript, Chart.js | UI, interactions, analytics visualization |
| Backend | Node.js, Express, Axios, Multer | API routes, upload handling, metadata services |
| Blockchain | Solidity, Hardhat, Ethers.js | Contract logic, testing, deployment |
| Tooling | npm, dotenv, nodemon, jest | Local dev workflow and testing |

---

## 📁 Project Structure

```text
LYNX-MUSIC-OWNERSHIP_17/
|- README.md
|- package.json
|- lynx-music-dapp/
|  |- .github/
|  |  |- CODEOWNERS
|  |- backend/
|  |  |- controllers/
|  |  |- routes/
|  |  |- index.js
|  |  |- package.json
|  |- blockchain/
|  |  |- contracts/
|  |  |- scripts/
|  |  |- test/
|  |  |- hardhat.config.js
|  |  |- package.json
|  |- frontend/
|  |  |- index.html
|  |  |- upload.html
|  |  |- css/
|  |  |- js/
|  |  |- package.json
|  |- README.md
```

---

## 🚀 Quick Start

```bash
# 1) Clone repository
git clone https://github.com/LegendarySumit/LYNX-MUSIC-OWNERSHIP_17.git
cd LYNX-MUSIC-OWNERSHIP_17/lynx-music-dapp

# 2) Install dependencies
cd backend
npm install

cd ../blockchain
npm install

cd ../frontend
npm install
```

```bash
# 3) Run backend
cd ../backend
npm start
```

```bash
# 4) Run frontend
cd ../frontend
npm start
```

```bash
# 5) Compile and test smart contracts (optional during UI/API development)
cd ../blockchain
npm run compile
npm test
```

---

## ⚙️ Configuration

Create `.env` files for backend and blockchain modules.

### Backend Environment (`lynx-music-dapp/backend/.env`)

| Variable | Example | Description |
|---|---|---|
| `PORT` | `5000` | Backend service port |
| `CORS_ORIGIN` | `http://localhost:3000` | Allowed frontend origin |
| `IPFS_URL` | `https://ipfs.infura.io:5001` | IPFS gateway/service URL |

### Blockchain Environment (`lynx-music-dapp/blockchain/.env`)

| Variable | Example | Description |
|---|---|---|
| `PRIVATE_KEY` | `your_private_key` | Deployer wallet private key |
| `INFURA_URL` | `your_rpc_url` | RPC endpoint (Sepolia/Goerli/etc.) |

Security note: never commit private keys, API secrets, seed phrases, or service credentials.

---

## 📚 Usage

1. Start backend and frontend services.
2. Open frontend in browser and connect wallet (if required by flow).
3. Mint tracks from Creator Studio.
4. Browse marketplace and save assets to vault.
5. Manage playlists and review analytics from the dashboard.
6. Use backend APIs for metadata integration and testing.

---

## 🔌 API Endpoints

### Base URL

```text
http://localhost:5000
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service health check |
| `GET` | `/api/music/metadata` | Fetch all metadata |
| `GET` | `/api/music/metadata/:id` | Fetch metadata by ID |
| `POST` | `/api/music/upload` | Upload music metadata |
| `PUT` | `/api/music/metadata/:id` | Update metadata |
| `DELETE` | `/api/music/metadata/:id` | Delete metadata |

### Example Request

```bash
curl -X GET http://localhost:5000/api/music/metadata
```

---

## 📊 Project Statistics

| Metric | Value |
|---|---|
| Main Modules | 3 (`backend`, `blockchain`, `frontend`) |
| Backend Routes | 6 core endpoints (+ health) |
| Smart Contract Tooling | Hardhat + Ethers.js |
| Analytics UI | Chart.js-based dashboard |
| Code Owner | LegendarySumit |

---

## 🐛 Troubleshooting

| Issue | Likely Cause | Solution |
|---|---|---|
| Backend not starting | Missing `.env` variables | Add required backend env values and restart |
| Wallet not connecting | MetaMask unavailable or locked | Install/unlock MetaMask and refresh page |
| Contract deploy fails | Invalid RPC/private key | Validate `INFURA_URL` and `PRIVATE_KEY` |
| CORS errors | Origin mismatch | Set correct `CORS_ORIGIN` in backend `.env` |

---

## 🔮 Future Enhancements

- [ ] Role-based creator and admin access
- [ ] On-chain royalty split management UI
- [ ] Advanced dashboard filters and exports
- [ ] Test coverage expansion across backend and contracts
- [ ] CI pipeline for lint, test, and deploy checks

---

## 📄 License

MIT

---

## 👨‍💻 Author

**AshLynx-RTX4090-GT**

- GitHub: [@AshLynx-RTX4090-GT](https://github.com/AshLynx-RTX4090-GT)
- Project: [LYNX-MUSIC-OWNERSHIP_17](https://github.com/AshLynx-RTX4090-GT/LYNX-MUSIC-OWNERSHIP_17)

<div align="center">

**🎯 Own the Sound. Verify the Rights. Scale the Future.**

*LYNX Music Ownership • Web3-ready music infrastructure*

---

**⭐ Star this repo if you find it helpful!**

</div>
