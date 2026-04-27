import React from 'react';
import { motion } from 'motion/react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="relative w-24 h-24">
        <motion.div
          className="absolute inset-0 border-4 border-indigo-500/20 rounded-3xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 border-2 border-indigo-500 border-t-transparent border-l-transparent rounded-3xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-2 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 p-2">
          <img src="/logo.png" alt="Logo" className="w-full h-full object-contain animate-pulse" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-white font-black uppercase tracking-[0.3em] text-sm animate-pulse">Nexus Digital</p>
        <p className="text-indigo-400/60 font-bold uppercase tracking-[0.1em] text-[10px]">Ma'lumotlar yuklanmoqda...</p>
      </div>
    </div>
  );
};
