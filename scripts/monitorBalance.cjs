const { ethers } = require("hardhat");

async function monitorBalance() {
  const provider = new ethers.JsonRpcProvider("https://rpc.sepolia-api.lisk.com");
  const address = "0x503E1371e1576Bc375EB0424F28DE18edA22E6f5";
  
  console.log("🔍 Monitoring Lisk Sepolia balance for:", address);
  console.log("⏰ Checking every 30 seconds...");
  console.log("📱 Try these faucets while this runs:");
  console.log("   - https://sepolia-faucet.lisk.com/");
  console.log("   - Discord: https://discord.com/invite/lisk");
  console.log("   - Telegram: https://t.me/Lisk_HQ");
  console.log("Press Ctrl+C to stop monitoring\n");
  
  let lastBalance = 0n;
  let checkCount = 0;
  
  setInterval(async () => {
    try {
      checkCount++;
      const balance = await provider.getBalance(address);
      const balanceEth = ethers.formatEther(balance);
      
      process.stdout.write(`\r[${checkCount}] Balance: ${balanceEth} ETH`);
      
      if (balance > lastBalance) {
        console.log(`\n🎉 BALANCE UPDATED! New balance: ${balanceEth} ETH`);
        if (balance > ethers.parseEther("0.001")) {
          console.log("✅ Sufficient balance for deployment!");
          console.log("🚀 Run: npx hardhat run scripts/deploy.cjs --network lisk");
          process.exit(0);
        }
      }
      
      lastBalance = balance;
    } catch (error) {
      process.stdout.write(`\r[${checkCount}] Error checking balance`);
    }
  }, 30000); // Check every 30 seconds
}

monitorBalance();
