export type ScreenType = 'welcome' | 'settings' | 'whitelist' | 'additional' | 'preview';

export interface SettingsData {
  name: string;
  symbol: string;
  description: string;
  totalSupply: string;
  decimals: string;
  imageFile: File | null;
  imagePreview: string;
}

export interface WhitelistData {
  addresses: string[];
  maxPerWallet: string;
  isEnabled: boolean;
  // New additional whitelist features
  prohibitSales: boolean;
  prohibitTransfers: boolean;
}

export interface AdditionalData {
  mintable: boolean;
  burnable: boolean;
  liquidityPool: boolean; // Changed from freezable
  scannerListing: boolean; // Changed from revokable
  taxRate: string;
  liquidityLock: boolean;
  liquidityLockDays: string; // NEW: Added liquidity lock period
  platformMint: boolean; // Changed from antiBot
}

export interface AppData {
  settings: SettingsData;
  whitelist: WhitelistData;
  additional: AdditionalData;
}