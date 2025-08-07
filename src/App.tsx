import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Header } from './components/Header';
import { FloatingParticles } from './components/FloatingParticles';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { WhitelistScreen } from './components/screens/WhitelistScreen';
import { AdditionalScreen } from './components/screens/AdditionalScreen';
import { PreviewScreen } from './components/screens/PreviewScreen';
import { Footer } from './components/Footer';
import { ScreenType, SettingsData, WhitelistData, AdditionalData, AppData } from './types';
import { INITIAL_APP_DATA, SLIDE_VARIANTS } from './constants';
import { calculateDirection, simulateWalletConnection } from './utils/navigation';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('welcome');
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [direction, setDirection] = useState(0);
  const [appData, setAppData] = useState<AppData>(INITIAL_APP_DATA);

  const handleConnectWallet = async () => {
    const { isConnected, address } = await simulateWalletConnection();
    setIsWalletConnected(isConnected);
    setWalletAddress(address);
  };

  const handleScreenChange = (newScreen: ScreenType) => {
    const newDirection = calculateDirection(currentScreen, newScreen);
    setDirection(newDirection);
    setCurrentScreen(newScreen);
  };

  const handleSettingsComplete = (data: SettingsData) => {
    setAppData(prev => ({ ...prev, settings: data }));
    setCurrentScreen('whitelist');
  };

  const handleWhitelistComplete = (data: WhitelistData) => {
    setAppData(prev => ({ ...prev, whitelist: data }));
    setCurrentScreen('additional');
  };

  const handleAdditionalComplete = (data: AdditionalData) => {
    setAppData(prev => ({ ...prev, additional: data }));
    setCurrentScreen('preview');
  };

  const handleComplete = () => {
    setCurrentScreen('welcome');
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <Header currentScreen={currentScreen} />

      {/* Screen content container */}
      <div className="relative min-h-screen">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentScreen}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="relative w-full"
          >
            {currentScreen === 'welcome' && (
              <WelcomeScreen
                onNext={() => handleScreenChange('settings')}
                onConnectWallet={handleConnectWallet}
                isWalletConnected={isWalletConnected}
                walletAddress={walletAddress}
              />
            )}
            
            {currentScreen === 'settings' && (
              <SettingsScreen
                onNext={handleSettingsComplete}
                onBack={() => handleScreenChange('welcome')}
                initialData={appData.settings}
              />
            )}
            
            {currentScreen === 'whitelist' && (
              <WhitelistScreen
                onNext={handleWhitelistComplete}
                onBack={() => handleScreenChange('settings')}
                initialData={appData.whitelist}
              />
            )}
            
            {currentScreen === 'additional' && (
              <AdditionalScreen
                onNext={handleAdditionalComplete}
                onBack={() => handleScreenChange('whitelist')}
                initialData={appData.additional}
              />
            )}
            
            {currentScreen === 'preview' && (
              <PreviewScreen
                onBack={() => handleScreenChange('additional')}
                onComplete={handleComplete}
                data={appData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
      <FloatingParticles />
    </div>
  );
}