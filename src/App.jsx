import React from 'react';
import AppHeader from './components/AppHeader';
import AppBody from './components/AppBody';
import AppFooter from './components/AppFooter';
import { SessionProvider } from './context/SessionContext'; 

export default function App() {
  return (
    <SessionProvider>
      <AppHeader />
      <AppBody />
      <AppFooter />
    </SessionProvider>
  );
}