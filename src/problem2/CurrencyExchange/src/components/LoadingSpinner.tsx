import * as React from 'react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = "Loading...", 
  size = 'md',
  className = ""
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className={`text-center ${className}`}>
      <div className={`inline-block animate-spin rounded-full border-b-2 border-primary-600 mb-4 ${sizeClasses[size]}`}></div>
      <p className="text-slate-600 font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;