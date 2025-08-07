import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Settings } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { SettingsData } from '../../types';

interface SettingsScreenProps {
  onNext: (data: SettingsData) => void;
  onBack: () => void;
  initialData: SettingsData;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onNext,
  onBack,
  initialData
}) => {
  const [formData, setFormData] = useState<SettingsData>(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const handleChange = (field: keyof SettingsData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-6">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <h2 className="screen-heading text-4xl mb-4">Token Settings</h2>
          <p className="text-lg opacity-70">Configure your token's basic properties</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="glass-card p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Token Name */}
              <div>
                <label className="block text-sm opacity-80 mb-2">Token Name</label>
                <input
                  type="text"
                  value={formData.tokenName}
                  onChange={(e) => handleChange('tokenName', e.target.value)}
                  className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  placeholder="My Awesome Token"
                  required
                />
              </div>

              {/* Token Symbol */}
              <div>
                <label className="block text-sm opacity-80 mb-2">Token Symbol</label>
                <input
                  type="text"
                  value={formData.tokenSymbol}
                  onChange={(e) => handleChange('tokenSymbol', e.target.value.toUpperCase())}
                  className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  placeholder="MAT"
                  maxLength={10}
                  required
                />
              </div>

              {/* Total Supply */}
              <div>
                <label className="block text-sm opacity-80 mb-2">Total Supply</label>
                <input
                  type="number"
                  value={formData.totalSupply}
                  onChange={(e) => handleChange('totalSupply', parseInt(e.target.value))}
                  className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none no-arrows"
                  placeholder="1000000"
                  min="1"
                  required
                />
              </div>

              {/* Decimals */}
              <div>
                <label className="block text-sm opacity-80 mb-2">Decimals</label>
                <input
                  type="number"
                  value={formData.decimals}
                  onChange={(e) => handleChange('decimals', parseInt(e.target.value))}
                  className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none no-arrows"
                  placeholder="18"
                  min="0"
                  max="18"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <label className="block text-sm opacity-80 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                rows={3}
                placeholder="Describe your token..."
              />
            </div>

            {/* Feature Toggles */}
            <div className="mt-8">
              <h3 className="screen-heading text-lg mb-4">Token Features</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { key: 'mintable', label: 'Mintable', description: 'Allow creating new tokens after deployment' },
                  { key: 'burnable', label: 'Burnable', description: 'Allow tokens to be permanently destroyed' },
                  { key: 'pausable', label: 'Pausable', description: 'Allow pausing all token transfers' },
                  { key: 'accessControl', label: 'Access Control', description: 'Enable role-based permissions' }
                ].map((feature) => (
                  <div key={feature.key} className="glass-card p-4 flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{feature.label}</h4>
                      <p className="text-sm opacity-60 mt-1">{feature.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer ml-4">
                      <input
                        type="checkbox"
                        checked={formData[feature.key as keyof SettingsData] as boolean}
                        onChange={(e) => handleChange(feature.key as keyof SettingsData, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-500 peer-checked:to-pink-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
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