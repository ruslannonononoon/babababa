import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Download, Eye, Rocket } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { AppData } from '../../types';

interface PreviewScreenProps {
  onBack: () => void;
  onComplete: () => void;
  data: AppData;
}

export const PreviewScreen: React.FC<PreviewScreenProps> = ({
  onBack,
  onComplete,
  data
}) => {
  const handleDeploy = () => {
    // Simulate deployment process
    alert('🚀 Token deployment initiated! This would connect to Solana blockchain in production.');
    onComplete();
  };

  const handleDownloadConfig = () => {
    const configData = JSON.stringify(data, null, 2);
    const blob = new Blob([configData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.settings.tokenSymbol}_config.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-32">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mb-6">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h2 className="screen-heading text-4xl mb-4">Preview & Deploy</h2>
          <p className="text-lg opacity-70">Review your token configuration before deployment</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-6"
        >
          {/* Token Overview */}
          <div className="glass-card p-6">
            <h3 className="screen-heading text-xl mb-4">Token Overview</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="opacity-70">Name:</span>
                  <span className="font-medium">{data.settings.tokenName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Symbol:</span>
                  <span className="font-medium">{data.settings.tokenSymbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Total Supply:</span>
                  <span className="font-medium">{data.settings.totalSupply.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Decimals:</span>
                  <span className="font-medium">{data.settings.decimals}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="opacity-70">Mintable:</span>
                  <span className={`font-medium ${data.settings.mintable ? 'text-green-400' : 'text-gray-400'}`}>
                    {data.settings.mintable ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Burnable:</span>
                  <span className={`font-medium ${data.settings.burnable ? 'text-green-400' : 'text-gray-400'}`}>
                    {data.settings.burnable ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Pausable:</span>
                  <span className={`font-medium ${data.settings.pausable ? 'text-green-400' : 'text-gray-400'}`}>
                    {data.settings.pausable ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Access Control:</span>
                  <span className={`font-medium ${data.settings.accessControl ? 'text-green-400' : 'text-gray-400'}`}>
                    {data.settings.accessControl ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>
            
            {data.settings.description && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm opacity-70">{data.settings.description}</p>
              </div>
            )}
          </div>

          {/* Feature Summary */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Whitelist */}
            <div className="glass-card p-4">
              <h4 className="screen-heading flex items-center gap-2 mb-3">
                <CheckCircle className={`w-4 h-4 ${data.whitelist.enableWhitelist ? 'text-green-400' : 'text-gray-400'}`} />
                Whitelist
              </h4>
              {data.whitelist.enableWhitelist ? (
                <div className="text-sm space-y-1">
                  <p>Max Size: {data.whitelist.maxWhitelistSize}</p>
                  <p>Duration: {data.whitelist.whitelistDuration}h</p>
                  <p>Addresses: {data.whitelist.whitelistAddresses.length}</p>
                </div>
              ) : (
                <p className="text-sm opacity-50">Disabled</p>
              )}
            </div>

            {/* Anti-Bot */}
            <div className="glass-card p-4">
              <h4 className="screen-heading flex items-center gap-2 mb-3">
                <CheckCircle className={`w-4 h-4 ${data.additional.enableAntiBot ? 'text-green-400' : 'text-gray-400'}`} />
                Anti-Bot
              </h4>
              {data.additional.enableAntiBot ? (
                <div className="text-sm space-y-1">
                  <p>Max TX: {data.additional.maxTxAmount.toLocaleString()}</p>
                  <p>Max Wallet: {data.additional.maxWalletSize.toLocaleString()}</p>
                  <p>Delay: {data.additional.tradingDelay}s</p>
                </div>
              ) : (
                <p className="text-sm opacity-50">Disabled</p>
              )}
            </div>

            {/* Tax & Reflection */}
            <div className="glass-card p-4">
              <h4 className="screen-heading flex items-center gap-2 mb-3">
                <CheckCircle className={`w-4 h-4 ${(data.additional.enableTax || data.additional.enableReflection) ? 'text-green-400' : 'text-gray-400'}`} />
                Tax & Rewards
              </h4>
              {data.additional.enableTax || data.additional.enableReflection ? (
                <div className="text-sm space-y-1">
                  {data.additional.enableTax && (
                    <>
                      <p>Buy Tax: {data.additional.buyTax}%</p>
                      <p>Sell Tax: {data.additional.sellTax}%</p>
                    </>
                  )}
                  {data.additional.enableReflection && (
                    <p>Reflection: {data.additional.reflectionPercentage}%</p>
                  )}
                </div>
              ) : (
                <p className="text-sm opacity-50">Disabled</p>
              )}
            </div>
          </div>

          {/* Deployment Actions */}
          <div className="glass-card p-6">
            <h3 className="screen-heading text-xl mb-4">Ready to Deploy</h3>
            <p className="text-sm opacity-70 mb-6">
              Your token is configured and ready for deployment to the Solana blockchain. 
              This action will create your token contract and make it available for trading.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <GlassButton
                onClick={handleDownloadConfig}
                variant="outline"
                icon={Download}
                className="flex-1"
              >
                Download Config
              </GlassButton>
              
              <GlassButton
                onClick={handleDeploy}
                icon={Rocket}
                className="flex-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30"
              >
                Deploy Token
              </GlassButton>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <GlassButton
              onClick={onBack}
              variant="outline"
              icon={ArrowLeft}
            >
              Back
            </GlassButton>
            
            <GlassButton
              onClick={onComplete}
              variant="outline"
            >
              Start Over
            </GlassButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
};