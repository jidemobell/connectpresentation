import React, { useState, useEffect, useCallback } from 'react';
import { PoliticalHierarchyProvider } from './src/contexts/PoliticalHierarchyContext';
import AppNavigation from './src/navigation/AppNavigation';
import SplashScreen from './src/components/SplashScreen';
import * as ExpoSplashScreen from 'expo-splash-screen';

// Prevent native splash from auto-hiding
ExpoSplashScreen.preventAutoHideAsync();

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    // Hide native splash immediately and show our custom one
    async function prepare() {
      await ExpoSplashScreen.hideAsync();
      setAppIsReady(true);
    }
    prepare();
  }, []);

  if (!appIsReady) {
    return null;
  }

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <PoliticalHierarchyProvider>
      <AppNavigation />
    </PoliticalHierarchyProvider>
  );
}
