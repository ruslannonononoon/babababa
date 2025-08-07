import React from 'react';
import { motion } from 'framer-motion';
import { ScreenType } from '../types';

interface HeaderProps {
  currentScreen: ScreenType;
}

const screenProgress = {
  welcome: 0,
  settings: 25,
  whitelist: 50,
  additional: 75,
  preview: 100
};

export const Header: React.FC<HeaderProps> = ({ currentScreen }) => {
  const progress = screenProgress[currentScreen];

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-semibold">E</span>
              </div>
              <h1 className="etherea-title text-xl">Etherea</h1>
            </div>
            
            <div className="text-right">
              <p className="text-sm opacity-70">Token Creator</p>
            </div>
          </div>
          
          {/* Enhanced Progress Bar */}
          <div className="enhanced-progress-bg rounded-full h-3 overflow-hidden">
            <motion.div
              className="enhanced-progress-fill h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>
          
          <div className="flex justify-between text-xs mt-2 opacity-60">
            <span>Start</span>
            <span>Settings</span>
            <span>Whitelist</span>
            <span>Features</span>
            <span>Create</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};