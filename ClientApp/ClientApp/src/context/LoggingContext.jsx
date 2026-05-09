import { createContext } from 'react';

export const LoggingContext = createContext({
  trackResources: (category, name) => {
    // console.log('Track resource:', category, name);
  },
});

export const LoggingContextProvider = ({ children }) => {
  const trackResources = (category, name) => {
    // console.log('Track resource:', category, name);
  };

  return (
    <LoggingContext.Provider value={{ trackResources }}>
      {children}
    </LoggingContext.Provider>
  );
};

