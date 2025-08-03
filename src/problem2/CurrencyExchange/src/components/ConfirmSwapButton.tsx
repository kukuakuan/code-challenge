import * as React from 'react';

interface ConfirmSwapButtonProps {
  onConfirm: () => void;
  disabled: boolean;
  isLoading: boolean;
  className?: string;
}

const ConfirmSwapButton: React.FC<ConfirmSwapButtonProps> = ({
  onConfirm,
  disabled,
  isLoading,
  className = ""
}) => {
  return (
    <button
      onClick={onConfirm}
      disabled={disabled}
      className={`btn-primary w-full flex items-center justify-center space-x-2 text-sm sm:text-base py-3 sm:py-4 ${className}`}
      type="button"
      aria-label={isLoading ? "Processing swap" : "Confirm swap"}
    >
      {isLoading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
          <span>Processing Swap...</span>
        </>
      ) : (
        <span>Confirm Swap</span>
      )}
    </button>
  );
};

export default ConfirmSwapButton;