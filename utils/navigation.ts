import { ScreenType } from '../types';
import { SCREEN_DIRECTION } from '../constants';

export function calculateDirection(currentScreen: ScreenType, newScreen: ScreenType): number {
  return SCREEN_DIRECTION[newScreen] - SCREEN_DIRECTION[currentScreen];
}

export async function simulateWalletConnection(): Promise<{ isConnected: boolean; address: string }> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return {
    isConnected: true,
    address: '7xKK4XRk8Nk6zKx7b9mH5pL2vN8sQ1wR4eT6yU7iO9pA'
  };
}