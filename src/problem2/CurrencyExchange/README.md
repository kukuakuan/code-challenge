# Currency Exchange App

A modern React-based cryptocurrency exchange application built with TypeScript and Vite that allows users to swap tokens and manage their wallet balances.

## 🚀 Features

### 🔄 Currency Exchange
- **Real-time Token Swapping**: Exchange between various cryptocurrencies with live pricing
- **Bi-directional Conversion**: Input amounts in either "from" or "to" fields with automatic calculation
- **Live Exchange Rates**: Fetches real-time prices from Switcheo API
- **Token Selection**: Choose from a wide variety of supported tokens with visual icons
- **Smart Validation**: Form validation to ensure valid amounts and prevent same-token swaps
- **Swap Simulation**: Complete swap flow with loading states and success confirmations

### 💼 Wallet Management
- **Multi-Blockchain Support**: View balances across Ethereum, Osmosis, Arbitrum, Zilliqa, and Neo
- **Portfolio Overview**: Calculate and display total portfolio value in USD
- **Priority Sorting**: Balances sorted by blockchain priority for better organization
- **Real-time Values**: Live USD value calculation for all holdings
- **Clean Interface**: Modern, responsive design with Tailwind CSS

### 🛠️ Technical Features
- **TypeScript**: Full type safety and better development experience
- **Responsive Design**: Mobile-first design that works on all devices
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Smooth loading indicators throughout the app
- **Custom Hooks**: Reusable logic with `useTokenData` and `useExchangeForm`
- **Modern React**: Built with React 19 and modern React patterns

## 🏗️ Tech Stack

- **Frontend**: React 19.1.0, TypeScript
- **Routing**: React Router DOM 7.7.1
- **Styling**: Tailwind CSS 3.4.17
- **Build Tool**: Vite 6.0.7
- **Package Manager**: pnpm
- **Linting**: ESLint with TypeScript support
- **API**: Switcheo prices API for real-time token data

## 📦 Installation

1. **Clone the repository and navigate to the CurrencyExchange directory**
   ```bash
   cd src/problem2/CurrencyExchange
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking
- `pnpm validate` - Run linting, type checking, and build

## 🧭 Application Structure

```
src/
├── components/          # Reusable UI components
│   ├── AmountInput.tsx     # Amount input with validation
│   ├── TokenSelector.tsx   # Token selection dropdown
│   ├── SwapButton.tsx      # Swap tokens button
│   ├── ExchangeRateInfo.tsx # Exchange rate display
│   ├── ConfirmSwapButton.tsx # Confirm swap action
│   ├── LoadingSpinner.tsx   # Loading indicator
│   └── ErrorAlert.tsx      # Error/success messages
├── hooks/               # Custom React hooks
│   ├── useTokenData.ts     # Token data fetching and management
│   └── useExchangeForm.ts  # Exchange form logic and validation
├── pages/               # Main application pages
│   ├── exchange-currency/  # Currency exchange page
│   └── wallet/            # Wallet overview page
├── types/               # TypeScript type definitions
│   └── exchange.ts        # Exchange-related types
├── constants/           # Application constants
│   └── config.ts          # API endpoints, UI config, error messages
└── assets/              # Static assets
```

## 🔧 Configuration

The application uses several configuration constants that can be modified in `src/constants/config.ts`:

- **API Endpoints**: Switcheo prices API and token icons
- **Default Tokens**: Default from/to token selection (USD/ETH)
- **UI Settings**: Swap delays, decimal places, success message duration
- **Network Fees**: Simulated network fees and slippage

## 🎯 Usage Guide

### Currency Exchange
1. **Navigate to Exchange**: Click "Go to Currency Exchange" from the home page
2. **Select Tokens**: Choose your source and destination tokens from the dropdowns
3. **Enter Amount**: Input the amount you want to exchange in either field
4. **Review Rate**: Check the current exchange rate displayed
5. **Swap Tokens**: Use the swap button to quickly reverse the exchange direction
6. **Confirm Swap**: Click "Confirm Swap" to execute the transaction

### Wallet Overview
1. **Navigate to Wallet**: Click "Go to Wallet" from the home page
2. **View Balances**: See all your token balances across different blockchains
3. **Check Values**: View both token amounts and USD equivalent values
4. **Portfolio Total**: See your total portfolio value at the top

## 🔗 API Integration

The application integrates with external APIs:

- **Prices API**: `https://interview.switcheo.com/prices.json`
  - Provides real-time token pricing data
  - Updates automatically on page load
  - Handles multiple currencies and date ranges

- **Token Icons**: `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens`
  - Displays token icons in selectors
  - Automatically generates icon URLs based on token symbols

## 🎨 Design System

The application uses a consistent design system with:
- **Colors**: Primary blue (#646cff) with semantic color coding
- **Typography**: Modern font stack with proper hierarchy
- **Spacing**: Consistent spacing using Tailwind CSS utilities
- **Components**: Reusable components with consistent styling
- **Responsive**: Mobile-first responsive design

## 🐛 Error Handling

Comprehensive error handling includes:
- **Network Errors**: Graceful handling of API failures
- **Validation Errors**: Real-time form validation with clear messages
- **Loading States**: Smooth loading indicators during data fetching
- **User Feedback**: Success and error messages for all actions

## 🔮 Future Enhancements

Potential improvements and features:
- **Real Transactions**: Integrate with actual blockchain networks
- **Historical Data**: Add price charts and historical data
- **Advanced Orders**: Support for limit orders and advanced trading features
- **Multiple Wallets**: Support for connecting multiple wallet providers
- **Dark Mode**: Add dark theme support
- **Localization**: Multi-language support

## 📄 License

This project is part of a coding challenge and is for demonstration purposes.

## 🤝 Contributing

This is a demo project, but feedback and suggestions are welcome!

---

**Built with ❤️ using React, TypeScript, and Vite**