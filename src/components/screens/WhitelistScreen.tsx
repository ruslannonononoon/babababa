import React, { useState } from 'react';
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Shield, Plus, X } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { WhitelistData } from '../../types';

interface WhitelistScreenProps {
  onNext: (data: WhitelistData) => void;
  onBack: () => void;
  initialData: WhitelistData;
}

export const WhitelistScreen: React.FC<WhitelistScreenProps> = ({
  onNext,
  onBack,
  initialData
}) => {
  const [formData, setFormData] = useState<WhitelistData>(initialData);
  const [newAddress, setNewAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const handleChange = (field: keyof WhitelistData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addAddress = () => {
    if (newAddress.trim() && !formData.whitelistAddresses.includes(newAddress.trim())) {
      setFormData(prev => ({
        ...prev,
        whitelistAddresses: [...prev.whitelistAddresses, newAddress.trim()]
      }));
      setNewAddress('');
    }
  };

  const removeAddress = (address: string) => {
    setFormData(prev => ({
      ...prev,
      whitelistAddresses: prev.whitelistAddresses.filter(addr => addr !== address)
    }));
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
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="screen-heading text-4xl mb-4">Whitelist Settings</h2>
          <p className="text-lg opacity-70">Control who can access your token initially</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="glass-card p-8">
            {/* Enable Whitelist Toggle */}
            <div className="mb-8">
              <div className="glass-card p-4 flex items-center justify-between">
                <div>
                  <h3 className="screen-heading text-lg">Enable Whitelist</h3>
                  <p className="text-sm opacity-60 mt-1">Restrict initial token access to specific addresses</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.enableWhitelist}
                    onChange={(e) => handleChange('enableWhitelist', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-green-500 peer-checked:to-blue-500"></div>
                </label>
              </div>
            </div>

            {formData.enableWhitelist && (
              <>
                {/* Whitelist Configuration */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm opacity-80 mb-2">Max Whitelist Size</label>
                    <input
                      type="number"
                      value={formData.maxWhitelistSize}
                      onChange={(e) => handleChange('maxWhitelistSize', parseInt(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none no-arrows"
                      min="1"
                      max="1000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm opacity-80 mb-2">Whitelist Duration (hours)</label>
                    <input
                      type="number"
                      value={formData.whitelistDuration}
                      onChange={(e) => handleChange('whitelistDuration', parseInt(e.target.value))}
                      className="w-full glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none no-arrows"
                      min="1"
                      max="168"
                      required
                    />
                  </div>
                </div>

                {/* Add Address */}
                <div className="mb-6">
                  <label className="block text-sm opacity-80 mb-2">Add Whitelist Address</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newAddress}
                      onChange={(e) => setNewAddress(e.target.value)}
                      className="flex-1 glass-card p-3 bg-white/10 border-0 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      placeholder="Enter Solana wallet address..."
                    />
                    <GlassButton
                      onClick={addAddress}
                      type="button"
                      icon={Plus}
                      disabled={!newAddress.trim()}
                    >
                      Add
                    </GlassButton>
                  </div>
                </div>

                {/* Whitelist Addresses */}
                {formData.whitelistAddresses.length > 0 && (
                  <div className="mb-6">
                    <h4 className="screen-heading text-sm mb-3">
                      Whitelisted Addresses ({formData.whitelistAddresses.length}/{formData.maxWhitelistSize})
                    </h4>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {formData.whitelistAddresses.map((address, index) => (
                        <motion.div
                          key={address}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="glass-card p-3 flex items-center justify-between"
                        >
                          <code className="text-sm opacity-80 flex-1 mr-4 break-all">
                            {address}
                          </code>
                          <button
                            type="button"
                            onClick={() => removeAddress(address)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <X size={16} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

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