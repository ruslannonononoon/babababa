export type ScreenType = 'welcome' | 'settings' | 'whitelist' | 'additional' | 'preview';

export interface SettingsData {
  tokenName: string;
  tokenSymbol: string;
  description: string;
  totalSupply: number;
  decimals: number;
  mintable: boolean;
  burnable: boolean;
  pausable: boolean;
  accessControl: boolean;
}

export interface WhitelistData {
  enableWhitelist: boolean;
  whitelistAddresses: string[];
  maxWhitelistSize: number;
  whitelistDuration: number;
}

export interface AdditionalData {
  enableAntiBot: boolean;
  maxTxAmount: number;
  maxWalletSize: number;
  tradingDelay: number;
  enableTax: boolean;
  buyTax: number;
  sellTax: number;
  liquidityTax: number;
  marketingTax: number;
  enableReflection: boolean;
  reflectionPercentage: number;
}

export interface AppData {
  settings: SettingsData;
  whitelist: WhitelistData;
  additional: AdditionalData;
}