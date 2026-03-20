// MetaMask Wallet Connection Logic

class MetaMaskWallet {
    /**
     * Get NFT balance for a user (number of owned NFTs)
     * @param {string} contractAddress - NFT contract address
     */
    async getNFTBalance(contractAddress) {
      try {
        if (!this.userAddress) throw new Error("Wallet not connected");
        const contract = new ethers.Contract(
          contractAddress,
          window.abi, // Make sure abi.js exposes ABI as window.abi
          this.provider
        );
        const balance = await contract.balanceOf(this.userAddress);
        return Number(balance);
      } catch (error) {
        console.error("Error getting NFT balance:", error);
        return 0;
      }
    }

    /**
     * Get transaction history for a song NFT (by tokenId)
     * Uses Etherscan API (requires ETHERSCAN_API_KEY in backend or exposed via frontend)
     * @param {string} contractAddress - NFT contract address
     * @param {string|number} tokenId - NFT tokenId
     */
    async getNFTTransactions(contractAddress, tokenId) {
      try {
        const apiKey = window.ETHERSCAN_API_KEY || "";
        const url = `https://api-sepolia.etherscan.io/api?module=account&action=tokennfttx&contractaddress=${contractAddress}&tokenid=${tokenId}&apikey=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();
        if (data.status === "1") {
          return data.result;
        } else {
          return [];
        }
      } catch (error) {
        console.error("Error fetching NFT transactions:", error);
        return [];
      }
    }
  constructor() {
    this.provider = null;
    this.signer = null;
    this.userAddress = null;
    this.isConnected = false;
  }

  /**
   * Initialize or connect to MetaMask
   */
  async connect() {
    try {
      if (!window.ethereum) {
        throw new Error("MetaMask not installed. Please install MetaMask extension.");
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts"
      });

      this.userAddress = accounts[0];
      this.isConnected = true;

      // Initialize ethers provider
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();

      console.log("✅ Connected to MetaMask:", this.userAddress);
      return this.userAddress;
    } catch (error) {
      console.error("❌ MetaMask connection error:", error);
      throw error;
    }
  }

  /**
   * Get current connected account
   */
  async getAccount() {
    try {
      const accounts = await window.ethereum.request({
        method: "eth_accounts"
      });
      return accounts[0] || null;
    } catch (error) {
      console.error("Error getting account:", error);
      return null;
    }
  }

  /**
   * Check if wallet is connected
   */
  async checkConnection() {
    const account = await this.getAccount();
    if (account) {
      this.userAddress = account;
      this.isConnected = true;
      return true;
    }
    return false;
  }

  /**
   * Get the current network
   */
  async getNetwork() {
    try {
      const network = await this.provider.getNetwork();
      return {
        chainId: network.chainId,
        name: network.name
      };
    } catch (error) {
      console.error("Error getting network:", error);
      return null;
    }
  }

  /**
   * Switch to a specific network
   */
  async switchNetwork(chainId) {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }]
      });
      return true;
    } catch (error) {
      if (error.code === 4902) {
        console.log("Network not found in MetaMask");
        return false;
      }
      console.error("Error switching network:", error);
      return false;
    }
  }

  /**
   * Get wallet balance
   */
  async getBalance() {
    try {
      if (!this.userAddress) return null;
      const balance = await this.provider.getBalance(this.userAddress);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error("Error getting balance:", error);
      return null;
    }
  }

  /**
   * Disconnect wallet
   */
  disconnect() {
    this.provider = null;
    this.signer = null;
    this.userAddress = null;
    this.isConnected = false;
    console.log("❌ Disconnected from MetaMask");
  }

  /**
   * Sign a message
   */
  async signMessage(message) {
    try {
      if (!this.signer) throw new Error("Wallet not connected");
      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error) {
      console.error("Error signing message:", error);
      throw error;
    }
  }
}

// Create global instance
const wallet = new MetaMaskWallet();

// Listen for account changes
if (window.ethereum) {
  window.ethereum.on("accountsChanged", (accounts) => {
    if (accounts.length === 0) {
      wallet.disconnect();
      console.log("MetaMask disconnected");
    } else {
      wallet.userAddress = accounts[0];
      console.log("Account changed to:", accounts[0]);
    }
  });

  // Listen for chain changes
  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });
}
