import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <motion.footer 
      className="fixed bottom-0 left-0 right-0 z-40 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between text-sm opacity-70">
            <p>© 2024 Etherea Token Creator</p>
            <p>Powered by Solana Blockchain</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};