import { useState, useCallback, useEffect } from "react";
import type {
  Token,
  ExchangeFormData,
  ExchangeFormErrors,
} from "../types/exchange";
import { CONFIG, ERROR_MESSAGES, SUCCESS_MESSAGES } from "../constants/config";

interface UseExchangeFormProps {
  tokens: Token[];
}

export const useExchangeForm = ({ tokens }: UseExchangeFormProps) => {
  // Form state
  const [formData, setFormData] = useState<ExchangeFormData>({
    fromToken: null,
    toToken: null,
    fromAmount: "",
    toAmount: "",
  });

  // Error states
  const [errors, setErrors] = useState<ExchangeFormErrors>({
    fromAmount: "",
    toAmount: "",
    general: null,
  });

  // UI states
  const [isSwapping, setIsSwapping] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  // Initialize default tokens when tokens are loaded
  useEffect(() => {
    if (tokens.length > 0 && !formData.fromToken && !formData.toToken) {
      const defaultFrom =
        tokens.find((t) => t.symbol === CONFIG.DEFAULT_TOKENS.FROM) ||
        tokens[0];
      const defaultTo =
        tokens.find((t) => t.symbol === CONFIG.DEFAULT_TOKENS.TO) || tokens[1];

      setFormData((prev) => ({
        ...prev,
        fromToken: defaultFrom,
        toToken: defaultTo,
      }));
    }
  }, [tokens, formData.fromToken, formData.toToken]);

  // Exchange calculation utilities
  const calculateToAmount = useCallback(
    (amount: string, from: Token, to: Token): string => {
      if (!amount || !from || !to || isNaN(Number(amount))) return "";
      const numAmount = Number(amount);
      if (numAmount <= 0) return "";

      const exchangeRate = from.price / to.price;
      return (numAmount * exchangeRate).toFixed(CONFIG.UI.PRICE_DECIMALS);
    },
    []
  );

  const calculateFromAmount = useCallback(
    (amount: string, from: Token, to: Token): string => {
      if (!amount || !from || !to || isNaN(Number(amount))) return "";
      const numAmount = Number(amount);
      if (numAmount <= 0) return "";

      const exchangeRate = to.price / from.price;
      return (numAmount * exchangeRate).toFixed(CONFIG.UI.PRICE_DECIMALS);
    },
    []
  );

  // Clear specific error
  const clearError = useCallback((field: keyof ExchangeFormErrors) => {
    setErrors((prev) => ({
      ...prev,
      [field]: field === "general" ? null : "",
    }));
  }, []);

  // Handle amount changes
  const handleFromAmountChange = useCallback(
    (value: string) => {
      setFormData((prev) => ({ ...prev, fromAmount: value }));
      clearError("fromAmount");

      if (formData.fromToken && formData.toToken && value) {
        const calculatedTo = calculateToAmount(
          value,
          formData.fromToken,
          formData.toToken
        );
        setFormData((prev) => ({ ...prev, toAmount: calculatedTo }));
      } else {
        setFormData((prev) => ({ ...prev, toAmount: "" }));
      }
    },
    [formData.fromToken, formData.toToken, calculateToAmount, clearError]
  );

  const handleToAmountChange = useCallback(
    (value: string) => {
      setFormData((prev) => ({ ...prev, toAmount: value }));
      clearError("toAmount");

      if (formData.fromToken && formData.toToken && value) {
        const calculatedFrom = calculateFromAmount(
          value,
          formData.toToken,
          formData.fromToken
        );
        setFormData((prev) => ({ ...prev, fromAmount: calculatedFrom }));
      } else {
        setFormData((prev) => ({ ...prev, fromAmount: "" }));
      }
    },
    [formData.fromToken, formData.toToken, calculateFromAmount, clearError]
  );

  // Handle token selection
  const handleFromTokenChange = useCallback(
    (token: Token | null) => {
      setFormData((prev) => ({ ...prev, fromToken: token }));
      clearError("general");

      if (token && formData.toToken && formData.fromAmount) {
        const calculatedTo = calculateToAmount(
          formData.fromAmount,
          token,
          formData.toToken
        );
        setFormData((prev) => ({ ...prev, toAmount: calculatedTo }));
      }
    },
    [formData.toToken, formData.fromAmount, calculateToAmount, clearError]
  );

  const handleToTokenChange = useCallback(
    (token: Token | null) => {
      setFormData((prev) => ({ ...prev, toToken: token }));
      clearError("general");

      if (token && formData.fromToken && formData.fromAmount) {
        const calculatedTo = calculateToAmount(
          formData.fromAmount,
          formData.fromToken,
          token
        );
        setFormData((prev) => ({ ...prev, toAmount: calculatedTo }));
      }
    },
    [formData.fromToken, formData.fromAmount, calculateToAmount, clearError]
  );

  // Swap tokens
  const swapTokens = useCallback(() => {
    setFormData((prev) => ({
      fromToken: prev.toToken,
      toToken: prev.fromToken,
      fromAmount: prev.toAmount,
      toAmount: prev.fromAmount,
    }));
  }, []);

  // Validation
  const validateForm = useCallback((): boolean => {
    let isValid = true;
    const newErrors: ExchangeFormErrors = {
      fromAmount: "",
      toAmount: "",
      general: null,
    };

    if (!formData.fromAmount || Number(formData.fromAmount) <= 0) {
      newErrors.fromAmount = ERROR_MESSAGES.INVALID_FROM_AMOUNT;
      isValid = false;
    }

    if (!formData.toAmount || Number(formData.toAmount) <= 0) {
      newErrors.toAmount = ERROR_MESSAGES.INVALID_TO_AMOUNT;
      isValid = false;
    }

    if (!formData.fromToken) {
      newErrors.general = ERROR_MESSAGES.MISSING_FROM_TOKEN;
      isValid = false;
    }

    if (!formData.toToken) {
      newErrors.general = ERROR_MESSAGES.MISSING_TO_TOKEN;
      isValid = false;
    }

    if (formData.fromToken?.symbol === formData.toToken?.symbol) {
      newErrors.general = ERROR_MESSAGES.SAME_TOKEN_SELECTED;
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData]);

  // Handle swap
  const handleSwap = useCallback(async () => {
    setSuccess(null);
    clearError("general");

    if (!validateForm()) return;

    setIsSwapping(true);

    try {
      // Simulate swap processing
      await new Promise((resolve) => setTimeout(resolve, CONFIG.UI.SWAP_DELAY));

      const successMessage = SUCCESS_MESSAGES.SWAP_COMPLETED(
        formData.fromAmount,
        formData.fromToken!.symbol,
        formData.toAmount,
        formData.toToken!.symbol
      );

      setSuccess(successMessage);

      // Reset form after success
      setTimeout(() => {
        setFormData((prev) => ({
          ...prev,
          fromAmount: "",
          toAmount: "",
        }));
        setSuccess(null);
      }, CONFIG.UI.SUCCESS_MESSAGE_DURATION);
    } catch {
      setErrors((prev) => ({
        ...prev,
        general: ERROR_MESSAGES.SWAP_FAILED,
      }));
    } finally {
      setIsSwapping(false);
    }
  }, [formData, validateForm, clearError]);

  return {
    // Form data
    formData,
    errors,
    isSwapping,
    success,

    // Handlers
    handleFromAmountChange,
    handleToAmountChange,
    handleFromTokenChange,
    handleToTokenChange,
    swapTokens,
    handleSwap,

    // Utilities
    isFormValid:
      !errors.general &&
      !errors.fromAmount &&
      !errors.toAmount &&
      formData.fromToken &&
      formData.toToken &&
      formData.fromAmount &&
      formData.toAmount,
  };
};
