import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Zap, Shield, DollarSign } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { AdditionalData } from '../../types';

interface AdditionalScreenProps {
  onNext: (data: AdditionalData) => void;
  onBack: () => void;
  initialData: AdditionalData;
}

export const AdditionalScreen: React.FC<AdditionalScreenProps> = ({
  onNext,
  onBack,
  initialData
}) => {
  const [formData, setFormData] = useState<AdditionalData>(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const handleChange = (field: keyof AdditionalData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-32">
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mb-6">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="screen-heading text-4xl mb-4">Advanced Features</h2>
          <p className="text-lg opacity-70">Configure advanced token mechanics and protections</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Anti-Bot Protection */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
                <h3 className="screen-heading text-xl">Anti-Bot Protection</h3>
              </div>
              
              <div className="glass-card p-4 flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium">Enable Anti-Bot</h4>
                  <p className="text-sm opacity-60">Prevent automated trading bots</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.enableAntiBot}
                    onChange={(e) => handleChange('enableAntiBot', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-purple-500"></div>
                </label>
              </div>

              {formData.enableAntiBot && (
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Max Transaction Amount</label>
                    <input
                      type="number"
                      value={formData.maxTxAmount}
                      onChange={(e) => handleChange('maxTxAmount', parseInt(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none no-arrows"
                      min="1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Max Wallet Size</label>
                    <input
                      type="number"
                      value={formData.maxWalletSize}
                      onChange={(e) => handleChange('maxWalletSize', parseInt(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none no-arrows"
                      min="1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Trading Delay (seconds)</label>
                    <input
                      type="number"
                      value={formData.tradingDelay}
                      onChange={(e) => handleChange('tradingDelay', parseInt(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none no-arrows"
                      min="0"
                      max="300"
                      required
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Tax Configuration */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <DollarSign className="w-6 h-6 text-green-400" />
                <h3 className="screen-heading text-xl">Tax Configuration</h3>
              </div>
              
              <div className="glass-card p-4 flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium">Enable Transaction Tax</h4>
                  <p className="text-sm opacity-60">Collect fees on buy/sell transactions</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.enableTax}
                    onChange={(e) => handleChange('enableTax', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-green-500 peer-checked:to-blue-500"></div>
                </label>
              </div>

              {formData.enableTax && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Buy Tax (%)</label>
                    <input
                      type="number"
                      value={formData.buyTax}
                      onChange={(e) => handleChange('buyTax', parseFloat(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      min="0"
                      max="25"
                      step="0.1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Sell Tax (%)</label>
                    <input
                      type="number"
                      value={formData.sellTax}
                      onChange={(e) => handleChange('sellTax', parseFloat(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      min="0"
                      max="25"
                      step="0.1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Liquidity Tax (%)</label>
                    <input
                      type="number"
                      value={formData.liquidityTax}
                      onChange={(e) => handleChange('liquidityTax', parseFloat(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      min="0"
                      max="10"
                      step="0.1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Marketing Tax (%)</label>
                    <input
                      type="number"
                      value={formData.marketingTax}
                      onChange={(e) => handleChange('marketingTax', parseFloat(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      min="0"
                      max="10"
                      step="0.1"
                      required
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Reflection/Rewards */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h3 className="screen-heading text-xl">Reflection Rewards</h3>
              </div>
              
              <div className="glass-card p-4 flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium">Enable Reflection</h4>
                  <p className="text-sm opacity-60">Reward holders with passive income</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.enableReflection}
                    onChange={(e) => handleChange('enableReflection', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-yellow-500 peer-checked:to-orange-500"></div>
                </label>
              </div>

              {formData.enableReflection && (
                <div className="max-w-xs">
                  <label className="block text-sm opacity-80 mb-2">Reflection Percentage (%)</label>
                  <input
                    type="number"
                    value={formData.reflectionPercentage}
                    onChange={(e) => handleChange('reflectionPercentage', parseFloat(e.target.value))}
                    className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                    min="0.1"
                    max="10"
                    step="0.1"
                    required
                  />
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <GlassButton
                onClick={onBack}
                variant="outline"
                icon={ArrowLeft}
              >
                Back
              </GlassButton>
              
              <GlassButton
                type="submit"
                icon={ArrowRight}
              >
                Continue
              </GlassButton>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};