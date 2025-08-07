import React from 'react';

export const FloatingParticles: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Increase particle count from 12 to 20 */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute floating-particle opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${6 + Math.random() * 4}s`
          }}
        >
          <div 
            className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-300 to-purple-400 blur-sm"
            style={{
              transform: `scale(${0.5 + Math.random() * 1.5})`
            }}
          />
        </div>
      ))}
      
      {/* Larger floating elements with reduced count */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`large-${i}`}
          className="absolute floating-particle opacity-10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        >
          <div 
            className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 blur-md"
            style={{
              transform: `scale(${0.8 + Math.random() * 0.4})`
            }}
          />
        </div>
      ))}
    </div>
  );
};