import { useState, useEffect, useCallback } from 'react';
import type { Token, TokenPrice } from '../types/exchange';
import { CONFIG, ERROR_MESSAGES } from '../constants/config';

export const useTokenData = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const processTokenData = useCallback((data: TokenPrice[]): Token[] => {
    // Group data by currency to find the latest entry for each
    const currencyGroups = data.reduce((acc, item) => {
      if (!acc[item.currency]) {
        acc[item.currency] = [];
      }
      acc[item.currency].push(item);
      return acc;
    }, {} as Record<string, TokenPrice[]>);

    // For each currency, find the latest entry by date
    const tokenMap = new Map<string, Token>();
    
    Object.entries(currencyGroups).forEach(([currency, items]) => {
      // Sort by date and take the latest one
      const latestItem = items.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      )[0];

      tokenMap.set(currency, {
        symbol: latestItem.currency,
        price: latestItem.price,
        icon: `${CONFIG.API_ENDPOINTS.TOKEN_ICONS}/${latestItem.currency}.svg`,
      });
    });

    // Convert to array and sort alphabetically
    return Array.from(tokenMap.values()).sort((a, b) =>
      a.symbol.localeCompare(b.symbol)
    );
  }, []);

  const fetchTokenData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(CONFIG.API_ENDPOINTS.PRICES);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: TokenPrice[] = await response.json();
      
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Invalid data format received');
      }

      const processedTokens = processTokenData(data);
      setTokens(processedTokens);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : ERROR_MESSAGES.FETCH_FAILED;
      setError(errorMessage);
      console.error('Failed to fetch token data:', err);
    } finally {
      setLoading(false);
    }
  }, [processTokenData]);

  useEffect(() => {
    fetchTokenData();
  }, [fetchTokenData]);

  return {
    tokens,
    loading,
    error,
    refetch: fetchTokenData
  };
};