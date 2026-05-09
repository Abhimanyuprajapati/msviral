import React, { createContext, useState } from 'react';

const HistoryContextProvider = ({ children }) => {
  const [state, setState] = useState(null);

  return (
    <HistoryContext.Provider
      value={{
        state,
        setState,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
};

export default HistoryContextProvider;
export const HistoryContext = createContext();
