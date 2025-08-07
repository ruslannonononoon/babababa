import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wallet, ArrowRight } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface WelcomeScreenProps {
  onNext: () => void;
  onConnectWallet: () => void;
  isWalletConnected: boolean;
  walletAddress: string;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onNext,
  onConnectWallet,
  isWalletConnected,
  walletAddress
}) => {
  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-6)}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-32">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
            className="mx-auto w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-8 shadow-2xl"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="etherea-title text-6xl mb-4"
          >
            Etherea
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl opacity-80 mb-2"
          >
            Professional Token Creator
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg opacity-60 max-w-2xl mx-auto"
          >
            Create professional-grade tokens on Solana with advanced features, 
            built-in security, and customizable tokenomics.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {[
            {
              icon: "🛡️",
              title: "Security First",
              description: "Built-in anti-bot protection and security features"
            },
            {
              icon: "⚡",
              title: "Lightning Fast",
              description: "Deploy in minutes on Solana blockchain"
            },
            {
              icon: "🎨",
              title: "Fully Customizable",
              description: "Complete control over tokenomics and features"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
              className="glass-card p-6 text-center hover:scale-105 transition-transform"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="screen-heading text-lg mb-2">{feature.title}</h3>
              <p className="text-sm opacity-70">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Wallet Connection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="text-center">
            {!isWalletConnected ? (
              <>
                <h3 className="screen-heading text-xl mb-4">Connect Your Wallet</h3>
                <p className="opacity-70 mb-6">Connect your Solana wallet to get started</p>
                <GlassButton
                  onClick={onConnectWallet}
                  icon={Wallet}
                  size="lg"
                  className="mx-auto"
                >
                  Connect Wallet
                </GlassButton>
              </>
            ) : (
              <>
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-600 font-medium">Wallet Connected</span>
                </div>
                <p className="opacity-70 mb-6">
                  Connected to: <code className="bg-black/20 px-2 py-1 rounded">{truncateAddress(walletAddress)}</code>
                </p>
              </>
            )}
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="text-center"
        >
          <GlassButton
            onClick={onNext}
            disabled={!isWalletConnected}
            icon={ArrowRight}
            size="lg"
            className="text-xl px-12 py-4"
          >
            Start Creating
          </GlassButton>
          
          {!isWalletConnected && (
            <p className="text-sm opacity-50 mt-4">Connect your wallet to continue</p>
          )}
        </motion.div>
      </div>
    </div>
  );
};