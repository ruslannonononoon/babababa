import { ScreenType, AppData } from '../types';

export const SCREEN_DIRECTION: Record<ScreenType, number> = {
  welcome: 0,
  settings: 1,
  whitelist: 2,
  additional: 3,
  preview: 4,
};

export const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

export const INITIAL_APP_DATA: AppData = {
  settings: {
    name: '',
    symbol: '',
    description: '',
    totalSupply: '1000000', // Back to 1 million as default
    decimals: '9',
    imageFile: null,
    imagePreview: '',
  },
  whitelist: {
    addresses: [],
    maxPerWallet: '100',
    isEnabled: false,
    // New additional whitelist features - disabled by default
    prohibitSales: false,
    prohibitTransfers: false,
  },
  additional: {
    // ALL features disabled by default
    mintable: false,
    burnable: false,
    liquidityPool: false,
    scannerListing: false,
    taxRate: '1',
    liquidityLock: false,
    liquidityLockDays: '30', // NEW: Default 30 days
    platformMint: false,
  },
};