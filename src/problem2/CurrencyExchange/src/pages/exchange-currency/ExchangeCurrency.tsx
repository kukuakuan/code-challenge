import * as React from "react";
import { Link } from "react-router-dom";

// Hooks
import { useTokenData } from "../../hooks/useTokenData";
import { useExchangeForm } from "../../hooks/useExchangeForm";

// Components
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorAlert from "../../components/ErrorAlert";
import AmountInput from "../../components/AmountInput";
import TokenSelector from "../../components/TokenSelector";
import SwapButton from "../../components/SwapButton";
import ExchangeRateInfo from "../../components/ExchangeRateInfo";
import ConfirmSwapButton from "../../components/ConfirmSwapButton";

// Constants
import { ERROR_MESSAGES } from "../../constants/config";

// ExchangeCurrency Component
const ExchangeCurrency: React.FC = () => {
  // Custom hooks
  const { tokens, loading, error: tokenError } = useTokenData();
  const {
    formData,
    errors,
    isSwapping,
    success,
    handleFromAmountChange,
    handleToAmountChange,
    handleFromTokenChange,
    handleToTokenChange,
    swapTokens,
    handleSwap,
    isFormValid
  } = useExchangeForm({ tokens });

  // Loading state
  if (loading) {
    return (
      <div className="exchange-page">
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner 
            message={ERROR_MESSAGES.LOADING_TOKENS}
            size="lg"
          />
        </div>
      </div>
    );
  }

  // Error in loading tokens
  if (tokenError) {
    return (
      <div className="exchange-page">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <ErrorAlert 
              message={tokenError}
              type="error"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exchange-page">
      <div className="min-h-screen p-4 sm:p-6 lg:p-8 min-w-150">
        <div className="max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl mx-auto">
          {/* Back Button */}
          <div className="mb-4 sm:mb-6">
            <Link
              to="/"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm sm:text-base"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
              Currency Exchange
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
              Swap tokens instantly with the best rates
            </p>
          </div>

          {/* Main Exchange Card */}
          <div className="card space-y-4 sm:space-y-6 w-full">
            {/* Error/Success Messages */}
            {errors.general && (
              <ErrorAlert 
                message={errors.general}
                type="error"
              />
            )}
            
            {success && (
              <ErrorAlert 
                message={success}
                type="success"
              />
            )}

            {/* From Token Section */}
            <div>
              <AmountInput
                value={formData.fromAmount}
                onChange={handleFromAmountChange}
                error={errors.fromAmount}
                label="You Send"
                placeholder="0.00"
              />
              
              <div className="mt-3 sm:mt-4">
                <TokenSelector
                  tokens={tokens}
                  selectedToken={formData.fromToken}
                  onTokenChange={handleFromTokenChange}
                  label="From Token"
                />
              </div>
            </div>

            {/* Swap Button */}
            <SwapButton 
              onSwap={swapTokens}
              disabled={isSwapping}
            />

            {/* To Token Section */}
            <div>
              <AmountInput
                value={formData.toAmount}
                onChange={handleToAmountChange}
                error={errors.toAmount}
                label="You Receive"
                placeholder="0.00"
              />
              
              <div className="mt-3 sm:mt-4">
                <TokenSelector
                  tokens={tokens}
                  selectedToken={formData.toToken}
                  onTokenChange={handleToTokenChange}
                  label="To Token"
                />
              </div>
            </div>

            {/* Exchange Rate Info */}
            <ExchangeRateInfo
              fromToken={formData.fromToken}
              toToken={formData.toToken}
              fromAmount={formData.fromAmount}
            />

            {/* Confirm Swap Button */}
            <ConfirmSwapButton
              onConfirm={handleSwap}
              disabled={!isFormValid || isSwapping}
              isLoading={isSwapping}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangeCurrency;
