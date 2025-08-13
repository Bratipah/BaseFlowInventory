const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const address = await signer.getAddress();
  const balance = await ethers.provider.getBalance(address);
  
  console.log("Wallet address:", address);
  console.log("Current balance:", ethers.formatEther(balance), "ETH");
  
  if (balance === 0n) {
    console.log("\n❌ No ETH balance found!");
    console.log("Please get testnet ETH from the Lisk Sepolia faucet:");
    console.log("🚰 https://sepolia-faucet.lisk.com/");
    console.log("📋 Your address:", address);
  } else {
    console.log("✅ You have sufficient balance to deploy!");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
