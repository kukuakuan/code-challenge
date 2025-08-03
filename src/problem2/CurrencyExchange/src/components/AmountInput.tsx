import * as React from 'react';
import type { AmountInputProps } from '../types/exchange';

const AmountInput: React.FC<AmountInputProps> = ({
  value,
  onChange,
  error,
  placeholder = "0.00",
  label
}) => {
  return (
    <div className="space-y-3 sm:space-y-4">
      <label className="text-sm sm:text-base font-semibold text-slate-700">
        {label}
      </label>
      <div>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`input-field text-base sm:text-lg font-semibold ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
              : ""
          }`}
          min="0"
          step="any"
          aria-label={label}
          aria-invalid={!!error}
          aria-describedby={error ? `${label.toLowerCase().replace(/\s+/g, '-')}-error` : undefined}
        />
        {error && (
          <p 
            id={`${label.toLowerCase().replace(/\s+/g, '-')}-error`}
            className="text-red-600 text-sm mt-1"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default AmountInput;