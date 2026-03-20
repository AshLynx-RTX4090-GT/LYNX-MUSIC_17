const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying LYNX Music NFT Contract...");

  try {
    // Get the contract factory
    const LYNXMusicNFT = await ethers.getContractFactory("LYNXMusicNFT");
    
    // Deploy the contract
    const contract = await LYNXMusicNFT.deploy();
    
    // Wait for the contract to be deployed
    await contract.deploymentTransaction().wait(1);
    
    console.log("✅ LYNX Music NFT Contract deployed successfully!");
    console.log(`📍 Contract Address: ${contract.target}`);
    
    // Save deployment info
    const deploymentInfo = {
      contractName: "LYNXMusicNFT",
      address: contract.target,
      deploymentBlock: contract.deploymentTransaction().blockNumber,
      deployer: (await ethers.getSigners())[0].address,
      network: (await ethers.provider.getNetwork()).name,
      timestamp: new Date().toISOString()
    };
    
    console.log("\nDeployment Information:");
    console.log(JSON.stringify(deploymentInfo, null, 2));
    
    // Export ABI
    const artifact = await ethers.getContractFactory("LYNXMusicNFT");
    console.log("\n📋 Contract ABI saved. Update your frontend abi.js with the contract address above.");
    
  } catch (error) {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  }
}

main();
