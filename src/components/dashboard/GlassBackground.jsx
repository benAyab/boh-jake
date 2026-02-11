import React from 'react';
import { motion } from 'framer-motion';

const qualityColors = {
  excellent: 'from-emerald-400/20 to-teal-500/20',
  good: 'from-green-400/20 to-emerald-500/20',
  moderate: 'from-yellow-400/20 to-amber-500/20',
  poor: 'from-orange-400/20 to-red-500/20',
  very_poor: 'from-red-400/20 to-rose-600/20',
  hazardous: 'from-red-600/30 to-rose-800/30'
};

export default function GlassBackground({ quality = 'good' }) {
  const gradientClass = qualityColors[quality] || qualityColors.good;
  
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`}
      />
      
      <div className="absolute inset-0 backdrop-blur-3xl" />
      
      {/* Floating orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"
      />
      
      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 150, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-white/5 rounded-full blur-3xl"
      />
    </div>
  );
}