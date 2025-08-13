require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const PRIVATE_KEY = process.env.PRIVATE_KEY || "0x0000000000000000000000000000000000000000000000000000000000000000";
const BASE_SEPOLIA_RPC = process.env.BASE_SEPOLIA_RPC || "https://sepolia.base.org";

/** @type {import('hardhat/config').HardhatUserConfig} */
module.exports = {
  solidity: "0.8.19",
  paths: {
    sources: "./src/contracts",
  },
  networks: {
    hardhat: {
      chainId: 1337,
      accounts: [{
        privateKey: PRIVATE_KEY,
        balance: "10000000000000000000000" // 10000 ETH for testing
      }]
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 1337,
      accounts: [PRIVATE_KEY]
    },
    baseSepolia: {
      url: BASE_SEPOLIA_RPC,
      accounts: [PRIVATE_KEY],
      chainId: 84532,
    },
    lisk: {
      url: "https://rpc.sepolia-api.lisk.com",
      accounts: [PRIVATE_KEY],
      chainId: 4202,
    }
  },
  etherscan: {
    apiKey: {
      baseSepolia: process.env.BASESCAN_API_KEY || "",
    },
    customChains: [
      {
        network: "baseSepolia",
        chainId: 84532,
        urls: {
          apiURL: "https://api-sepolia.basescan.org/api",
          browserURL: "https://sepolia.basescan.org"
        }
      }
    ]
  }
};
