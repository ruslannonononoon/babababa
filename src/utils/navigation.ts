import { SCREEN_ORDER } from '../constants';

export const calculateDirection = (from: string, to: string): number => {
  const fromIndex = SCREEN_ORDER[from] || 0;
  const toIndex = SCREEN_ORDER[to] || 0;
  return toIndex - fromIndex;
};

export const simulateWalletConnection = async (): Promise<{
  isConnected: boolean;
  address: string;
}> => {
  // Simulate connection delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Generate a mock Solana wallet address
  const mockAddress = '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU';
  
  return {
    isConnected: true,
    address: mockAddress
  };
};