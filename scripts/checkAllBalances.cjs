const { ethers } = require("hardhat");

async function checkEthereumSepoliaBalance() {
  const provider = new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161");
  const address = "0x503E1371e1576Bc375EB0424F28DE18edA22E6f5";
  
  try {
    const balance = await provider.getBalance(address);
    console.log("=== Ethereum Sepolia Balance ===");
    console.log("Address:", address);
    console.log("Balance:", ethers.formatEther(balance), "ETH");
    
    if (balance > 0n) {
      console.log("✅ You have ETH on Ethereum Sepolia!");
      console.log("🌉 Now you can bridge it to Lisk Sepolia at: https://bridge.lisk.com/");
    } else {
      console.log("❌ No ETH found on Ethereum Sepolia");
      console.log("🚰 Get some from: https://sepoliafaucet.com/");
    }
  } catch (error) {
    console.error("Error checking balance:", error.message);
  }
}

async function checkLiskSepoliaBalance() {
  const provider = new ethers.JsonRpcProvider("https://rpc.sepolia-api.lisk.com");
  const address = "0x503E1371e1576Bc375EB0424F28DE18edA22E6f5";
  
  try {
    const balance = await provider.getBalance(address);
    console.log("\n=== Lisk Sepolia Balance ===");
    console.log("Address:", address);
    console.log("Balance:", ethers.formatEther(balance), "ETH");
    
    if (balance > 0n) {
      console.log("✅ You have ETH on Lisk Sepolia! Ready to deploy!");
    } else {
      console.log("❌ No ETH found on Lisk Sepolia");
    }
  } catch (error) {
    console.error("Error checking Lisk balance:", error.message);
  }
}

async function main() {
  console.log("🔍 Checking balances for address: 0x503E1371e1576Bc375EB0424F28DE18edA22E6f5\n");
  
  await checkEthereumSepoliaBalance();
  await checkLiskSepoliaBalance();
  
  console.log("\n📋 Next Steps:");
  console.log("1. If you have Ethereum Sepolia ETH → Bridge it to Lisk at https://bridge.lisk.com/");
  console.log("2. If you don't have Ethereum Sepolia ETH → Get some at https://sepoliafaucet.com/");
  console.log("3. Once you have Lisk Sepolia ETH → Deploy your contract!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
