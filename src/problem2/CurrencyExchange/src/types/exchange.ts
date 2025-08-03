// Exchange-related type definitions

export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

export interface Token {
  symbol: string;
  price: number;
  icon: string;
}

export interface ExchangeFormData {
  fromToken: Token | null;
  toToken: Token | null;
  fromAmount: string;
  toAmount: string;
}

export interface ExchangeFormErrors {
  fromAmount: string;
  toAmount: string;
  general: string | null;
}

export interface ExchangeState {
  tokens: Token[];
  loading: boolean;
  error: string | null;
  success: string | null;
  isSwapping: boolean;
}

export type ExchangeErrorType = 
  | 'FETCH_FAILED'
  | 'INVALID_AMOUNT'
  | 'SAME_TOKEN_SELECTED'
  | 'NETWORK_ERROR'
  | 'VALIDATION_ERROR';

export interface TokenSelectorProps {
  tokens: Token[];
  selectedToken: Token | null;
  onTokenChange: (token: Token | null) => void;
  label: string;
  error?: string;
}

export interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  label: string;
}

export interface ExchangeRateInfoProps {
  fromToken: Token | null;
  toToken: Token | null;
  fromAmount: string;
}