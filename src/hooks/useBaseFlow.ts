import { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import BaseFlowCore from '../contracts/BaseFlowCore.sol';

export function useBaseFlow() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createInvoice = useCallback(async (
    customer: string,
    amount: string,
    dueDate: number,
    metadata: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        process.env.VITE_CONTRACT_ADDRESS!,
        BaseFlowCore.abi,
        signer
      );

      const tx = await contract.createInvoice(
        customer,
        ethers.parseUnits(amount, 6), // USDC has 6 decimals
        dueDate,
        metadata
      );
      
      await tx.wait();
      return tx.hash;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateInventory = useCallback(async (
    itemId: string,
    quantity: number,
    price: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        process.env.VITE_CONTRACT_ADDRESS!,
        BaseFlowCore.abi,
        signer
      );

      const tx = await contract.updateInventory(
        itemId,
        quantity,
        ethers.parseUnits(price, 6)
      );
      
      await tx.wait();
      return tx.hash;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update inventory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createInvoice,
    updateInventory,
    loading,
    error
  };
}