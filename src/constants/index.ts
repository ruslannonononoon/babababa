import { AppData } from '../types';

export const INITIAL_APP_DATA: AppData = {
  settings: {
    tokenName: 'Etherea Token',
    tokenSymbol: 'ETH',
    description: 'A revolutionary token built with advanced features',
    totalSupply: 1000000,
    decimals: 18,
    mintable: false,
    burnable: false,
    pausable: false,
    accessControl: false,
  },
  whitelist: {
    enableWhitelist: false,
    whitelistAddresses: [],
    maxWhitelistSize: 100,
    whitelistDuration: 24,
  },
  additional: {
    enableAntiBot: false,
    maxTxAmount: 10000,
    maxWalletSize: 50000,
    tradingDelay: 5,
    enableTax: false,
    buyTax: 5,
    sellTax: 5,
    liquidityTax: 2,
    marketingTax: 3,
    enableReflection: false,
    reflectionPercentage: 2,
  },
};

export const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0
  })
};

export const SCREEN_ORDER: Record<string, number> = {
  welcome: 0,
  settings: 1,
  whitelist: 2,
  additional: 3,
  preview: 4
};