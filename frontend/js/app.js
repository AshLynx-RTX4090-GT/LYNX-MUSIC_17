// LYNX Music dApp - Main Application Logic

document.addEventListener('DOMContentLoaded', async () => {
  console.log("🚀 LYNX Music dApp initialized");

  // Initialize wallet connection listeners
  setupWalletListeners();
  
  // Check if already connected
  const isConnected = await wallet.checkConnection();
  if (isConnected) {
    updateWalletUI();
  }
});

/**
 * Setup wallet connection event listeners
 */
function setupWalletListeners() {
  const connectBtn = document.getElementById('connect-wallet-btn');
  const disconnectBtn = document.getElementById('disconnect-wallet-btn');

  if (connectBtn) {
    connectBtn.addEventListener('click', handleConnectWallet);
  }

  if (disconnectBtn) {
    disconnectBtn.addEventListener('click', handleDisconnectWallet);
  }
}

/**
 * Handle wallet connection
 */
async function handleConnectWallet() {
  try {
    const address = await wallet.connect();
    updateWalletUI();
    showAlert(`Connected: ${address}`, 'success');
  } catch (error) {
    showAlert(`Connection failed: ${error.message}`, 'error');
  }
}

/**
 * Handle wallet disconnection
 */
function handleDisconnectWallet() {
  wallet.disconnect();
  updateWalletUI();
  showAlert('Wallet disconnected', 'info');
}

/**
 * Update wallet UI based on connection status
 */
async function updateWalletUI() {
  const connectBtn = document.getElementById('connect-wallet-btn');
  const walletInfo = document.getElementById('wallet-info');

  if (wallet.isConnected && wallet.userAddress) {
    if (connectBtn) {
      connectBtn.style.display = 'none';
    }

    if (walletInfo) {
      const balance = await wallet.getBalance();
      const network = await wallet.getNetwork();
      
      walletInfo.innerHTML = `
        <div>
          <p>Address: ${wallet.userAddress.substring(0, 6)}...${wallet.userAddress.substring(38)}</p>
          <p>Balance: ${balance} ETH</p>
          <p>Network: ${network?.name || 'Unknown'}</p>
        </div>
      `;
    }
  } else {
    if (connectBtn) {
      connectBtn.style.display = 'block';
    }
    if (walletInfo) {
      walletInfo.innerHTML = '<p>Not connected</p>';
    }
  }
}

/**
 * Show alert message
 */
function showAlert(message, type = 'info') {
  const alertContainer = document.getElementById('alert-container');
  if (!alertContainer) return;

  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;

  alertContainer.appendChild(alert);

  setTimeout(() => {
    alert.remove();
  }, 5000);
}

/**
 * Upload music metadata
 */
async function handleMintMusic(event) {
  event.preventDefault();

  if (!wallet.isConnected) {
    showAlert('Please connect your wallet first', 'error');
    return;
  }

  try {
    const formData = new FormData(event.target);
    const title = formData.get('musicTitle');
    const artist = formData.get('musicArtist');
    const description = formData.get('musicDescription');

    // TODO: Upload to IPFS and get hash
    const metadataHash = 'QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7';

    // Initialize contract
    await musicContract.initialize();

    // Mint NFT
    const receipt = await musicContract.mintMusic(wallet.userAddress, metadataHash);

    showAlert(`Music NFT minted! Tx: ${receipt.hash}`, 'success');
    event.target.reset();
  } catch (error) {
    showAlert(`Error: ${error.message}`, 'error');
  }
}

/**
 * Fetch and display music metadata
 */
async function loadMusicMetadata() {
  try {
    const response = await fetch('/api/music/metadata');
    const data = await response.json();

    const musicContainer = document.getElementById('music-list');
    if (musicContainer && data.data) {
      musicContainer.innerHTML = data.data
        .map(music => `
          <div class="card">
            <h3>${music.title}</h3>
            <p><strong>Artist:</strong> ${music.artist}</p>
            <p>${music.description}</p>
          </div>
        `)
        .join('');
    }
  } catch (error) {
    console.error('Error loading music:', error);
  }
}

/**
 * Initialize page-specific functionality
 */
if (window.location.pathname.includes('upload.html')) {
  const uploadForm = document.getElementById('music-upload-form');
  if (uploadForm) {
    uploadForm.addEventListener('submit', handleMintMusic);
  }
} else {
  // Load music on dashboard
  loadMusicMetadata();
}

// Export functions for external use
window.wallet = wallet;
window.musicContract = musicContract;
window.showAlert = showAlert;
