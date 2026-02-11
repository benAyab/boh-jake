// Tabs.jsx
import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

const Tabs = ({ 
  children, 
  value, 
  onValueChange, 
  defaultValue,
  className = '' 
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  
  const handleValueChange = (newValue) => {
    if (onValueChange) {
      onValueChange(newValue);
    }
    if (value === undefined) {
      setInternalValue(newValue);
    }
  };

  return (
    <TabsContext.Provider value={{ 
      value: currentValue, 
      onValueChange: handleValueChange 
    }}>
      <div className={className}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

const TabsList = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div 
      className={`
        inline-flex items-center justify-center rounded-lg p-1
        ${className}
      `}
    >
      {children}
    </div>
  );
};

const TabsTrigger = ({ 
  children, 
  value, 
  className = '' 
}) => {
  const { value: currentValue, onValueChange } = useContext(TabsContext);
  
  const isActive = currentValue === value;
  
  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium
        transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
        disabled:pointer-events-none disabled:opacity-50
        ${isActive ? 'bg-white/60 shadow-sm' : 'hover:bg-white/30'}
        ${className}
      `}
      onClick={() => onValueChange(value)}
      data-state={isActive ? 'active' : 'inactive'}
    >
      {children}
    </button>
  );
};

const TabsContent = ({ 
  children, 
  value, 
  className = '' 
}) => {
  const { value: currentValue } = useContext(TabsContext);
  
  if (currentValue !== value) return null;
  
  return (
    <div 
      className={`
        mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// Export components
// Tabs.List = TabsList;
// Tabs.Trigger = TabsTrigger;
// Tabs.Content = TabsContent;

export {Tabs, TabsList,  TabsTrigger, TabsContent};