import { motion } from 'framer-motion';
import { ScreenType } from '../types';
import logoImage from 'figma:asset/d00e2b5924d98f768e2c28c871fa0a8cd6652c9e.png';

interface HeaderProps {
  currentScreen: ScreenType;
}

export function Header({ currentScreen }: HeaderProps) {
  const navigationSteps = [
    { key: 'welcome', label: 'Welcome' },
    { key: 'settings', label: 'Settings' },
    { key: 'whitelist', label: 'Whitelist' },
    { key: 'additional', label: 'Features' },
    { key: 'preview', label: 'Create' },
  ] as const;

  const getScreenProgress = (screen: ScreenType): number => {
    const screenOrder: Record<ScreenType, number> = {
      welcome: 0,
      settings: 1,
      whitelist: 2,
      additional: 3,
      preview: 4,
    };
    return screenOrder[screen];
  };

  return (
    <motion.div
      className="sticky top-0 left-0 right-0 z-50"
      style={{ marginTop: '-5px' }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative mx-4 mt-4">
        {/* Large logo positioned outside and to the left */}
        <motion.img
          src={logoImage}
          alt="Etherea Logo"
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20"
          style={{ 
            width: 'calc(80% * 0.8)', // 20% smaller than white panel width (80% of panel)
            height: 'auto',
            maxWidth: '48px', // Cap maximum size
          }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
        />
        
        {/* Glass card shifted right to center around logo + Etherea */}
        <div className="glass-card px-6 py-3" style={{ marginLeft: '60px' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Gray background centered around Etherea title only */}
              <div className="relative">
                <div 
                  className="absolute inset-0 rounded-lg backdrop-blur-sm"
                  style={{ 
                    margin: '-4px -6px',
                    borderRadius: '8px',
                    background: 'rgba(0, 0, 0, 0.0945)' // 10% lighter than previous 0.105
                  }}
                />
                
                {/* Etherea title centered in gray background */}
                <h1 className="text-lg font-bold etherea-title relative z-10 px-1">Etherea</h1>
              </div>
              
              {/* Navigation moved further right */}
              <div className="hidden md:flex items-center gap-2 text-sm relative" style={{ marginLeft: '30px' }}>
                {navigationSteps.map((step, index) => (
                  <div key={step.key} className="flex items-center">
                    <span 
                      className={`relative z-10 px-2 py-1 ${currentScreen === step.key ? 'etherea-title font-bold' : ''}`}
                      style={{ color: '#4A4A5A', fontWeight: '600' }}
                    >
                      {step.label}
                    </span>
                    {index < navigationSteps.length - 1 && (
                      <span style={{ color: '#6B6B7D', position: 'relative', zIndex: 10 }}>→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Enhanced progress bar with soft colors */}
            <div className="flex-1 max-w-xs ml-4">
              <div className="h-3 enhanced-progress-bg rounded-full overflow-hidden">
                <motion.div
                  className="h-full enhanced-progress-fill"
                  initial={{ width: '0%' }}
                  animate={{ 
                    width: `${(getScreenProgress(currentScreen) / 4) * 100}%` 
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}