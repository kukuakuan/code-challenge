import * as React from 'react';

interface SwapButtonProps {
  onSwap: () => void;
  disabled?: boolean;
}

const SwapButton: React.FC<SwapButtonProps> = ({ onSwap, disabled = false }) => {
  return (
    <div className="flex justify-center">
      <button
        onClick={onSwap}
        disabled={disabled}
        aria-label="Swap from and to tokens"
        className="btn-secondary w-12 h-12 rounded-full flex items-center justify-center hover:rotate-180 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:rotate-0"
        type="button"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      </button>
    </div>
  );
};

export default SwapButton;