# BaseFlow AI - AI-Powered Merchant Operating System
---

[![baseglowai.png](https://i.postimg.cc/xTPpWDtQ/baseglowai.png)](https://postimg.cc/nCC1DWyS)

---

## 🚀 Overview
**BaseFlow AI** is an AI-driven merchant operating system that automates:
- **QR & Embedded Checkouts** (USDC payments via Base smart wallets)
- **Smart Invoicing** (AI-generated invoices with payment links)
- **Real-Time Inventory Sync** (Shopify/WooCommerce integration)
- **Fiat Conversion** (Auto-convert USDC → USD via Coinbase)
- **Social Commerce** (Farcaster MiniApps for native storefronts)

Built on Base's ecosystem with AgentKit AI and Farcaster SDKs for maximum scalability.

---

## ✨ Key Features & Technical Implementation

### Smart Contract Integration
- **BaseFlowCore Contract**: Handles invoicing, inventory, and payments using Solidity 0.8.19
- **BaseFlowImplementation**: Concrete implementation of the core contract for easy deployment
- **Base Sepolia Support**: Testnet integration with verified contracts
- **USDC Integration**: Native stablecoin payments with 6 decimal precision
- **Wallet Integration**: RainbowKit v2 + Wagmi v2 for seamless wallet connectivity
- **Type-Safe Interactions**: Using viem for robust contract interactions

### Web3 Infrastructure
- **Chain Support**: Base Mainnet and Base Sepolia testnet
- **Wallet Management**: Multi-wallet support via RainbowKit with customized UI
- **Transaction Handling**: Optimized gas usage and transaction confirmation
- **Contract Events**: Real-time updates for invoices and inventory changes
- **TypeChain Integration**: Type-safe contract interactions with generated TypeScript types

### Frontend Architecture
- **React 18.3**: Latest React features for optimal performance
- **Mantine UI**: Modern component library for consistent design
- **TailwindCSS**: Utility-first CSS for responsive layouts
- **Framer Motion**: Smooth animations and transitions
- **React Query**: Efficient data fetching and caching

### Smart Contract Features
| Feature | Implementation | Benefits |
|---------|---------------|-----------|
| **Invoice System** | ERC20 (USDC) payments | Automated payment tracking |
| **Inventory Management** | On-chain state | Real-time stock updates |
| **Security** | OpenZeppelin contracts | Industry-standard security |
| **Gas Optimization** | Efficient storage | Lower transaction costs |
| **Reentrancy Protection** | ReentrancyGuard | Prevents attack vectors |
| **Access Control** | Ownable2Step | Secure ownership management |

---

## 🛠️ Technical Stack
- **Blockchain**: Base (Smart Wallets, USDC)
- **Smart Contracts**: Solidity 0.8.19 + OpenZeppelin 4.9.3
- **Frontend**: React 18.3 + Wagmi v2 + RainbowKit v2
- **State Management**: React Query + Wagmi Hooks
- **UI/UX**: Mantine v7 + TailwindCSS 3.4
- **Animations**: Framer Motion 11.5
- **Development**: Hardhat + TypeChain + Ethers.js
- **APIs**: Coinbase, Shopify, WooCommerce
- **Verification**: Hardhat Verify + BaseScan

---

## 📌 Why BaseFlow AI?
✅ **Web3-Native Architecture** – Built for Base ecosystem  
✅ **Type-Safe Contracts** – Robust contract interactions with TypeChain  
✅ **Multi-Wallet Support** – Universal wallet compatibility with RainbowKit v2  
✅ **Real-Time Updates** – Event-driven architecture with contract events  
✅ **Verified Contracts** – Transparent and auditable smart contracts on BaseScan

---

## 📈 Business Model
- **1%** transaction fee
- **Premium tiers** (Advanced AI features)
- **Affiliate revenue** (Supplier partnerships)

---

## 🚧 Technical Roadmap
- **Phase 1 (Complete)**
  - Smart contract deployment and verification
  - Wallet integration with RainbowKit v2
  - Base Sepolia testing and USDC integration
- **Phase 2 (In Progress)**
  - Multi-chain support
  - Advanced inventory tracking
  - Marketing automation
- **Phase 3 (Planned)**
  - Cross-chain operations
  - Layer 2 optimizations
  - Global payment systems

---

## 🤝 Development Setup

1. Clone the repository:
```bash
git clone https://github.com/Bratipah/BaseFlowAI.git
cd BaseFlowAI
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```env
# Frontend configuration
VITE_CONTRACT_ADDRESS=your_contract_address

# Contract deployment (if deploying contracts)
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key_here
```

4. Start development server:
```bash
npm run dev
```

5. Deploy contracts (optional):
```bash
npx hardhat run scripts/deploy.js --network baseSepolia
```

6. Verify contracts (optional):
```bash
npx hardhat verify --network baseSepolia DEPLOYED_CONTRACT_ADDRESS USDC_ADDRESS
```

## 🔧 Smart Contract Interaction
```typescript
// Example: Creating an invoice
const { createInvoice } = useBaseFlow();
await createInvoice(customerAddress, amount, dueDate, metadata);

// Example: Updating inventory
const { updateInventory } = useBaseFlow();
await updateInventory(itemId, quantity, price);
```

## 🌐 Supported Networks
- Base Mainnet
- Base Sepolia (Testing)

## 📜 License
MIT © 2024 BaseFlow AI Team
