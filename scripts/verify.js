import { run } from "hardhat";

async function main() {
  const contractAddress = "0xfF6C1d445D8bB1d5dbbdCb05D6C5AFCEF5371423";
  const USDC_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

  console.log("Verifying contract on Base Sepolia...");

  try {
    await run("verify:verify", {
      address: contractAddress,
      constructorArguments: [USDC_ADDRESS],
      contract: "src/contracts/BaseFlowImplementation.sol:BaseFlowImplementation"
    });
    console.log("Contract verified successfully!");
  } catch (error) {
    console.error("Error verifying contract:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
