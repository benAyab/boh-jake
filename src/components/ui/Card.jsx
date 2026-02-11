// Card.jsx
import React from 'react';

const Card = ({ 
  children, 
  className = '',
  variant = 'default',
  padding = 'default',
  shadow = 'default',
  ...props 
}) => {
  // Base styles that are always applied
  const baseStyles = 'rounded-lg border transition-all duration-200';
  
  // Variant styles
  const variantStyles = {
    default: 'bg-white border-gray-200',
    outlined: 'border-gray-300 bg-transparent',
    elevated: 'bg-white border-gray-200 shadow-sm',
  };
  
  // Padding styles
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
  };
  
  // Shadow styles
  const shadowStyles = {
    none: '',
    default: 'shadow-sm hover:shadow-md',
    lg: 'shadow-lg hover:shadow-xl',
  };

  return (
    <div 
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${shadowStyles[shadow]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};


// CardHeader component
export const CardHeader = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div 
      className={`
        flex flex-col space-y-1.5 p-6 pb-4
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// CardTitle component
export const CardTitle = ({ 
  children, 
  className = '' 
}) => {
  return (
    <h3 
      className={`
        text-lg font-semibold leading-none tracking-tight
        ${className}
      `}
    >
      {children}
    </h3>
  );
};

// CardContent component
export const CardContent = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div 
      className={`
        p-6 pt-0
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// Export des composants
// Card.Header = CardHeader;
// Card.Title = CardTitle;
// Card.Content = CardContent;

export default Card;