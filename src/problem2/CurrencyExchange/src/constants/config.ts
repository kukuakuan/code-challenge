// Application configuration constants

export const CONFIG = {
  API_ENDPOINTS: {
    PRICES: 'https://interview.switcheo.com/prices.json',
    TOKEN_ICONS: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens'
  },
  UI: {
    SWAP_DELAY: 2000,
    SUCCESS_MESSAGE_DURATION: 3000,
    PRICE_DECIMALS: 6,
    PRICE_DISPLAY_DECIMALS: 4
  },
  DEFAULT_TOKENS: {
    FROM: 'USD',
    TO: 'ETH'
  },
  FEES: {
    NETWORK_FEE: 0.50,
    SLIPPAGE_PERCENT: 0.5
  }
} as const;

export const ERROR_MESSAGES = {
  FETCH_FAILED: 'Failed to fetch token data',
  INVALID_FROM_AMOUNT: 'Please enter a valid amount to send',
  INVALID_TO_AMOUNT: 'Please enter a valid amount to receive',
  MISSING_FROM_TOKEN: 'Please select a token to send',
  MISSING_TO_TOKEN: 'Please select a token to receive',
  SAME_TOKEN_SELECTED: 'Cannot swap the same token',
  SWAP_FAILED: '❌ Swap failed. Please try again.',
  LOADING_TOKENS: 'Loading tokens...'
} as const;

export const SUCCESS_MESSAGES = {
  SWAP_COMPLETED: (fromAmount: string, fromSymbol: string, toAmount: string, toSymbol: string) =>
    `✅ Successfully swapped ${fromAmount} ${fromSymbol} for ${toAmount} ${toSymbol}!`
} as const;