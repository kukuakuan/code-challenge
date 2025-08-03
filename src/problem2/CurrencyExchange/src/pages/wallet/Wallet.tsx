import React, { useMemo, useCallback } from "react";

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}

// Clean props interface for the component
interface Props {
  className?: string;
  children?: React.ReactNode;
}

// Define blockchain priority mapping for better maintainability
const BLOCKCHAIN_PRIORITIES: Record<string, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
} as const;

// Custom hooks - These would typically be in separate files
const useWalletBalances = () => {
  // Mock implementation - replace with actual API call
  const [balances] = React.useState<WalletBalance[]>([
    { currency: "USD", amount: 1000, blockchain: "Ethereum" },
    { currency: "ETH", amount: 2.5, blockchain: "Ethereum" },
    { currency: "BTC", amount: 0.1, blockchain: "Bitcoin" },
    { currency: "OSMO", amount: 500, blockchain: "Osmosis" },
    { currency: "ARB", amount: 0, blockchain: "Arbitrum" }, // This should be filtered out
  ]);

  return balances;
};

const usePrices = () => {
  // Mock implementation - replace with actual price API
  const [prices] = React.useState<Record<string, number>>({
    USD: 1,
    ETH: 2000,
    BTC: 45000,
    OSMO: 0.5,
    ARB: 1.2,
  });

  return prices;
};

// WalletRow component with clean Tailwind CSS styling
interface WalletRowProps {
  currency: string;
  blockchain: string;
  amount: number;
  usdValue: number;
  formattedAmount: string;
}

const WalletRow: React.FC<WalletRowProps> = ({
  currency,
  blockchain,
  usdValue,
  formattedAmount,
}) => {
  const formatUSD = useCallback((value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  }, []);

  const getBlockchainColor = useCallback((blockchain: string) => {
    const colors: Record<string, string> = {
      Osmosis: "bg-purple-100 text-purple-800 border-purple-200",
      Ethereum: "bg-blue-100 text-blue-800 border-blue-200",
      Arbitrum: "bg-cyan-100 text-cyan-800 border-cyan-200",
      Zilliqa: "bg-green-100 text-green-800 border-green-200",
      Neo: "bg-orange-100 text-orange-800 border-orange-200",
      Bitcoin: "bg-yellow-100 text-yellow-800 border-yellow-200",
    };
    return colors[blockchain] || "bg-gray-100 text-gray-800 border-gray-200";
  }, []);

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{currency}</h3>
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full border ${getBlockchainColor(
              blockchain
            )}`}
          >
            {blockchain}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-gray-600">
            Amount:{" "}
            <span className="font-medium">
              {formattedAmount} {currency}
            </span>
          </p>
          <p className="text-sm text-gray-600">
            Value:{" "}
            <span className="font-medium text-green-600">
              {formatUSD(usdValue)}
            </span>
          </p>
        </div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-bold text-gray-900">
          {formattedAmount}
        </div>
        <div className="text-sm text-gray-500">{currency}</div>
      </div>
    </div>
  );
};

const WalletPage: React.FC<Props> = ({ className = "", children, ...rest }) => {
  const balances = useWalletBalances();
  const prices = usePrices();

  // Use proper typing and memoization for performance
  const getPriority = useCallback((blockchain: string): number => {
    return BLOCKCHAIN_PRIORITIES[blockchain] ?? -99;
  }, []);

  // Fixed logic and dependencies with proper error handling
  const sortedBalances = useMemo(() => {
    if (!balances?.length) return [];

    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        // Fixed: Filter for valid priorities AND positive amounts
        return balancePriority > -99 && balance.amount > 0;
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = getPriority(lhs.blockchain);
        const rightPriority = getPriority(rhs.blockchain);
        // Fixed: Proper comparison with return 0 for equal priorities
        return rightPriority - leftPriority;
      });
  }, [balances, getPriority]);

  // Combine formatting and mapping into single operation for efficiency
  const walletRows = useMemo(() => {
    if (!sortedBalances?.length) return [];

    return sortedBalances.map((balance: WalletBalance) => {
      const formattedAmount = balance.amount.toFixed(4);
      const usdValue = (prices[balance.currency] ?? 0) * balance.amount;

      return (
        <WalletRow
          key={`${balance.currency}-${balance.blockchain}`}
          currency={balance.currency}
          blockchain={balance.blockchain}
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={formattedAmount}
        />
      );
    });
  }, [sortedBalances, prices]);

  // Calculate total portfolio value
  const totalValue = useMemo(() => {
    return sortedBalances.reduce((total, balance) => {
      return total + (prices[balance.currency] ?? 0) * balance.amount;
    }, 0);
  }, [sortedBalances, prices]);

  const formatTotalValue = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalValue);

  // Handle empty state
  if (!balances?.length) {
    return (
      <div className={`max-w-4xl mx-auto p-6 ${className}`} {...rest}>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-5 h-5 text-blue-500 mr-3">ℹ️</div>
            <p className="text-blue-800">No wallet balances found.</p>
          </div>
        </div>
      </div>
    );
  }

  // Handle no filtered results
  if (!sortedBalances?.length) {
    return (
      <div className={`max-w-4xl mx-auto p-6 ${className}`} {...rest}>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-5 h-5 text-yellow-500 mr-3">⚠️</div>
            <p className="text-yellow-800">
              No balances available for supported blockchains with positive
              amounts.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-4xl mx-auto p-6 ${className}`} {...rest}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Wallet Overview
        </h1>
        <p className="text-gray-600 mb-4">
          Your cryptocurrency balances sorted by blockchain priority
        </p>
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-lg">
          <p className="text-sm opacity-90">Total Portfolio Value</p>
          <p className="text-2xl font-bold">{formatTotalValue}</p>
        </div>
      </div>

      {/* Wallet List */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-200">{walletRows}</div>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-500">
          Showing {sortedBalances.length} balance
          {sortedBalances.length !== 1 ? "s" : ""}
          with positive amounts from supported blockchains
        </p>
      </div>

      {children}
    </div>
  );
};
export default WalletPage;
