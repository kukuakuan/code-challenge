import * as React from "react";
import type { TokenSelectorProps } from "../types/exchange";
import { CONFIG } from "../constants/config";

const TokenSelector: React.FC<TokenSelectorProps> = ({
  tokens,
  selectedToken,
  onTokenChange,
  label,
  error,
}) => {
  const handleTokenChange = (symbol: string) => {
    const selected = tokens.find((t) => t.symbol === symbol) || null;
    onTokenChange(selected);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Token Selector Dropdown */}
      <div className="relative">
        <select
          value={selectedToken?.symbol || ""}
          onChange={(e) => handleTokenChange(e.target.value)}
          className={`input-field appearance-none cursor-pointer pr-10 ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
              : ""
          }`}
          aria-label={`Select ${label.toLowerCase()}`}
          aria-invalid={!!error}
        >
          <option value="">Select Token</option>
          {tokens.map((token) => (
            <option key={token.symbol} value={token.symbol}>
              {token.symbol}
            </option>
          ))}
        </select>

        {/* Dropdown Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="h-5 w-5 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {/* Token Info Display */}
      {selectedToken && (
        <div className="flex items-center space-x-3 p-3 sm:p-4 bg-slate-50 rounded-lg">
          <img
            src={selectedToken.icon}
            alt={`${selectedToken.symbol} icon`}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900 text-sm sm:text-base">
              {selectedToken.symbol}
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              ${selectedToken.price.toFixed(CONFIG.UI.PRICE_DISPLAY_DECIMALS)}
            </p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <p className="text-red-600 text-sm mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default TokenSelector;
