const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LYNXMusicNFT Contract", function () {
  let LYNXMusicNFT;
  let lynxMusic;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    LYNXMusicNFT = await ethers.getContractFactory("LYNXMusicNFT");
    lynxMusic = await LYNXMusicNFT.deploy();
    await lynxMusic.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await lynxMusic.owner()).to.equal(owner.address);
    });

    it("Should have correct name and symbol", async function () {
      expect(await lynxMusic.name()).to.equal("LYNX Music NFT");
      expect(await lynxMusic.symbol()).to.equal("LYNX-MUSIC");
    });
  });

  describe("Minting", function () {
    it("Should mint a music NFT", async function () {
      const metadataHash = "QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7";
      
      await expect(lynxMusic.mintMusic(addr1.address, metadataHash))
        .to.emit(lynxMusic, "MusicMinted")
        .withArgs(0, addr1.address, metadataHash);
      
      expect(await lynxMusic.ownerOf(0)).to.equal(addr1.address);
    });

    it("Should not allow non-owner to mint", async function () {
      const metadataHash = "QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7";
      
      await expect(
        lynxMusic.connect(addr1).mintMusic(addr1.address, metadataHash)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("Metadata", function () {
    beforeEach(async function () {
      const metadataHash = "QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7";
      await lynxMusic.mintMusic(addr1.address, metadataHash);
    });

    it("Should retrieve metadata hash", async function () {
      const metadataHash = await lynxMusic.getMetadata(0);
      expect(metadataHash).to.equal("QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7");
    });

    it("Should update metadata", async function () {
      const newHash = "QmNewHash123456789";
      
      await expect(lynxMusic.connect(addr1).updateMetadata(0, newHash))
        .to.emit(lynxMusic, "MetadataUpdated")
        .withArgs(0, newHash);
      
      expect(await lynxMusic.getMetadata(0)).to.equal(newHash);
    });
  });

  describe("Royalties", function () {
    beforeEach(async function () {
      const metadataHash = "QmVeD1ixXf2nP5KqF6kL7vN9bH8jK2mL3oP4qR5sT6uV7";
      await lynxMusic.mintMusic(addr1.address, metadataHash);
    });

    it("Should set royalty percentage", async function () {
      await expect(lynxMusic.connect(addr1).setRoyalty(0, 10))
        .to.emit(lynxMusic, "RoyaltySet")
        .withArgs(0, addr1.address, 10);
      
      expect(await lynxMusic.getRoyalty(0)).to.equal(10);
    });

    it("Should reject invalid royalty percentage", async function () {
      await expect(
        lynxMusic.connect(addr1).setRoyalty(0, 101)
      ).to.be.revertedWith("Invalid percentage");
    });
  });
});
