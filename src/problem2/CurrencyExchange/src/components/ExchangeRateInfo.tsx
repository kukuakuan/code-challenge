import * as React from 'react';
import type { ExchangeRateInfoProps } from '../types/exchange';
import { CONFIG } from '../constants/config';

const ExchangeRateInfo: React.FC<ExchangeRateInfoProps> = ({
  fromToken,
  toToken,
  fromAmount
}) => {
  // Don't render if required data is missing
  if (!fromToken || !toToken || !fromAmount) {
    return null;
  }

  const exchangeRate = fromToken.price / toToken.price;

  return (
    <div className="bg-primary-50 p-3 sm:p-4 rounded-lg space-y-2">
      {/* Exchange Rate */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
        <span className="text-xs sm:text-sm text-slate-600">
          Exchange Rate
        </span>
        <span className="text-xs sm:text-sm font-semibold text-slate-900 break-all">
          1 {fromToken.symbol} = {exchangeRate.toFixed(CONFIG.UI.PRICE_DECIMALS)} {toToken.symbol}
        </span>
      </div>
      
      {/* Fee Information */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-xs text-slate-500">
        <span>Network fee: ~${CONFIG.FEES.NETWORK_FEE.toFixed(2)}</span>
        <span>Slippage: {CONFIG.FEES.SLIPPAGE_PERCENT}%</span>
      </div>
    </div>
  );
};

export default ExchangeRateInfo;