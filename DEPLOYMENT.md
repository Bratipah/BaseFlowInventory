# BaseFlowAI Contract Deployment Guide

This guide provides step-by-step instructions for deploying the BaseFlowImplementation contract to the Base Sepolia testnet.

## Prerequisites

1. Node.js and npm installed
2. A wallet with Base Sepolia ETH for gas fees
3. A Base Sepolia RPC URL (you can use the public one: https://sepolia.base.org)
4. A BaseScan API key (for contract verification)

## Setup

1. Clone the repository:
```bash
git clone https://github.com/Bratipah/BaseFlowAI.git
cd BaseFlowAI
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on the `.env.example` file:
```bash
cp .env.example .env
```

4. Edit the `.env` file and add your private key and BaseScan API key:
```
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key_here
```

## Deployment

1. Deploy the contract to Base Sepolia:
```bash
npx hardhat run scripts/deploy.js --network baseSepolia
```

2. After deployment, you'll see the contract address in the console. Copy this address and add it to your `.env` file:
```
VITE_CONTRACT_ADDRESS=your_deployed_contract_address_here
```

3. Verify the contract on BaseScan:
```bash
# First, update the contractAddress in scripts/verify.js with your deployed contract address
# Then run:
npx hardhat run scripts/verify.js --network baseSepolia
```

## Frontend Integration

1. Start the development server:
```bash
npm run dev
```

2. The frontend will use the contract address from the `VITE_CONTRACT_ADDRESS` environment variable.

## Contract Architecture

- `BaseFlowCore.sol`: Abstract contract that contains all the core functionality
- `BaseFlowImplementation.sol`: Concrete implementation of BaseFlowCore that can be deployed

## Contract Functions

### Invoice Management

- `createInvoice(address customer, uint256 amount, uint256 dueDate, string calldata metadata)`: Creates a new invoice
- `payInvoice(bytes32 invoiceId)`: Pays an existing invoice

### Inventory Management

- `updateInventory(string calldata itemId, uint256 quantity, uint256 price)`: Updates inventory for an item
- `getInventory(address merchant, string calldata itemId)`: Gets inventory details for an item

## Testing

To run tests:
```bash
npx hardhat test
```

## Troubleshooting

- If you encounter issues with contract deployment, make sure you have enough Base Sepolia ETH for gas fees
- If contract verification fails, double-check your BaseScan API key and the contract address
- If the frontend can't connect to the contract, make sure the `VITE_CONTRACT_ADDRESS` environment variable is set correctly
