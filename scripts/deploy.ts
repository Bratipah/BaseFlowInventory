import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const hre = require("hardhat");
const ethers = hre.ethers;

async function main() {
  // USDC address on Base Sepolia
  const USDC_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

  console.log("Deploying BaseFlowImplementation contract...");

  const BaseFlowImplementation = await ethers.getContractFactory("BaseFlowImplementation");
  const baseFlowImplementation = await BaseFlowImplementation.deploy(USDC_ADDRESS);

  await baseFlowImplementation.waitForDeployment();

  console.log(`BaseFlowImplementation deployed to: ${await baseFlowImplementation.getAddress()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });