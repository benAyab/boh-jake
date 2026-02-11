    // src/components/Button.jsx
    import React from 'react';
/*
    const Button = ({ children, onClick, className = '', ...props }) => {
      const baseStyles = 'px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-opacity-75';
      const defaultStyles = 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500';

      return (
        <button
          onClick={onClick}
          className={`${baseStyles} ${defaultStyles} ${className}`}
          {...props}
        >
          {children}
        </button>
      );
    };
  */

// Button.jsx - Version avancée


const Button = ({ 
  children,
  onClick,
  variant = 'default',
  size = 'default',
  className = '',
  disabled = false,
  loading = false,
  asChild = false,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  
  const variantStyles = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm',
    destructive: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm',
    outline: 'border border-gray-300 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-900 shadow-sm',
    ghost: 'bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-700 hover:text-gray-900',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 shadow-sm',
    link: 'text-blue-600 underline-offset-4 hover:underline bg-transparent p-0 h-auto'
  };
  
  const sizeStyles = {
    sm: 'h-8 px-3 text-sm gap-1.5',
    default: 'h-10 px-4 py-2 gap-2',
    lg: 'h-12 px-6 text-lg gap-2.5',
    icon: 'h-10 w-10'
  };

  const Comp = asChild ? 'span' : 'button';

  return (
    <Comp
      onClick={onClick}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${loading ? 'cursor-wait' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </Comp>
  );
};

export default Button;