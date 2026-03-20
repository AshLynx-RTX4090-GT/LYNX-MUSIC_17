// Smart Contract Interaction Logic

class MusicNFTContract {
  constructor() {
    this.contract = null;
    this.contractAddress = CONTRACT_ADDRESS;
    this.contractABI = CONTRACT_ABI;
  }

  /**
   * Initialize contract instance
   */
  async initialize() {
    try {
      if (!wallet.signer) {
        throw new Error("Wallet not connected");
      }

      this.contract = new ethers.Contract(
        this.contractAddress,
        this.contractABI,
        wallet.signer
      );

      console.log("✅ Contract initialized:", this.contractAddress);
      return this.contract;
    } catch (error) {
      console.error("❌ Error initializing contract:", error);
      throw error;
    }
  }

  /**
   * Mint a new music NFT
   */
  async mintMusic(toAddress, metadataHash) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const tx = await this.contract.mintMusic(toAddress, metadataHash);
      const receipt = await tx.wait();
      
      console.log("✅ Music NFT minted successfully");
      return receipt;
    } catch (error) {
      console.error("❌ Error minting music:", error);
      throw error;
    }
  }

  /**
   * Get music metadata
   */
  async getMetadata(tokenId) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const metadata = await this.contract.getMetadata(tokenId);
      return metadata;
    } catch (error) {
      console.error("❌ Error getting metadata:", error);
      throw error;
    }
  }

  /**
   * Update music metadata
   */
  async updateMetadata(tokenId, newMetadataHash) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const tx = await this.contract.updateMetadata(tokenId, newMetadataHash);
      const receipt = await tx.wait();
      
      console.log("✅ Metadata updated successfully");
      return receipt;
    } catch (error) {
      console.error("❌ Error updating metadata:", error);
      throw error;
    }
  }

  /**
   * Set royalty percentage
   */
  async setRoyalty(tokenId, percentage) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const tx = await this.contract.setRoyalty(tokenId, percentage);
      const receipt = await tx.wait();
      
      console.log("✅ Royalty set successfully");
      return receipt;
    } catch (error) {
      console.error("❌ Error setting royalty:", error);
      throw error;
    }
  }

  /**
   * Get royalty percentage
   */
  async getRoyalty(tokenId) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const royalty = await this.contract.getRoyalty(tokenId);
      return royalty.toString();
    } catch (error) {
      console.error("❌ Error getting royalty:", error);
      throw error;
    }
  }

  /**
   * Get NFT owner
   */
  async getOwner(tokenId) {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const owner = await this.contract.ownerOf(tokenId);
      return owner;
    } catch (error) {
      console.error("❌ Error getting owner:", error);
      throw error;
    }
  }

  /**
   * Get contract name
   */
  async getContractName() {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const name = await this.contract.name();
      return name;
    } catch (error) {
      console.error("❌ Error getting contract name:", error);
      throw error;
    }
  }

  /**
   * Get contract symbol
   */
  async getContractSymbol() {
    try {
      if (!this.contract) {
        throw new Error("Contract not initialized");
      }

      const symbol = await this.contract.symbol();
      return symbol;
    } catch (error) {
      console.error("❌ Error getting contract symbol:", error);
      throw error;
    }
  }
}

// Create global instance
const musicContract = new MusicNFTContract();
