import React, { createContext, useState, useContext } from 'react';

export const SessionContext = createContext({}); 

export const SessionProvider = ({ children }) => {
  const session = useState({ page: 'home' });
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  return useContext(SessionContext);
};