import { useState, useCallback } from 'react';
import { parseEther, formatEther } from 'viem';
import { useContractWrite, useContractRead } from 'wagmi';
import BaseFlowCore from '../contracts/BaseFlowCore.sol';

export function useBaseFlow() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { write: createInvoice } = useContractWrite({
    address: process.env.VITE_CONTRACT_ADDRESS as `0x${string}`,
    abi: BaseFlowCore.abi,
    functionName: 'createInvoice',
  });

  const { write: updateInventory } = useContractWrite({
    address: process.env.VITE_CONTRACT_ADDRESS as `0x${string}`,
    abi: BaseFlowCore.abi,
    functionName: 'updateInventory',
  });

  const handleCreateInvoice = useCallback(async (
    customer: string,
    amount: string,
    dueDate: number,
    metadata: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      
      await createInvoice({
        args: [customer, parseEther(amount), BigInt(dueDate), metadata],
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [createInvoice]);

  const handleUpdateInventory = useCallback(async (
    itemId: string,
    quantity: number,
    price: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      
      await updateInventory({
        args: [itemId, BigInt(quantity), parseEther(price)],
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update inventory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [updateInventory]);

  return {
    createInvoice: handleCreateInvoice,
    updateInventory: handleUpdateInventory,
    loading,
    error
  };
}