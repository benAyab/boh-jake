import React from 'react';
import { motion } from 'framer-motion';

const qualityLevels = {
  excellent: {
    label: 'Excellente',
    color: 'from-emerald-400 to-teal-500',
    textColor: 'text-emerald-700',
    bgColor: 'bg-emerald-500/10',
    description: 'La qualité de l\'air est excellente. Idéal pour toutes activités en extérieur.'
  },
  good: {
    label: 'Bonne',
    color: 'from-green-400 to-emerald-500',
    textColor: 'text-green-700',
    bgColor: 'bg-green-500/10',
    description: 'La qualité de l\'air est bonne. Conditions favorables pour les activités extérieures.'
  },
  moderate: {
    label: 'Moyenne',
    color: 'from-yellow-400 to-amber-500',
    textColor: 'text-yellow-700',
    bgColor: 'bg-yellow-500/10',
    description: 'Qualité de l\'air acceptable. Personnes sensibles : limitez les efforts prolongés.'
  },
  poor: {
    label: 'Mauvaise',
    color: 'from-orange-400 to-red-500',
    textColor: 'text-orange-700',
    bgColor: 'bg-orange-500/10',
    description: 'Qualité de l\'air médiocre. Limitez les activités extérieures intenses.'
  },
  very_poor: {
    label: 'Très mauvaise',
    color: 'from-red-400 to-rose-600',
    textColor: 'text-red-700',
    bgColor: 'bg-red-500/10',
    description: 'Qualité de l\'air très mauvaise. Évitez les efforts physiques en extérieur.'
  },
  hazardous: {
    label: 'Dangereuse',
    color: 'from-red-600 to-rose-800',
    textColor: 'text-red-800',
    bgColor: 'bg-red-600/10',
    description: 'Qualité de l\'air dangereuse. Restez à l\'intérieur autant que possible.'
  }
};

export default function QualityIndicator({ quality = 'good', zone = '' }) {
  const level = qualityLevels[quality] || qualityLevels.good;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden"
    >
      <div className="bg-white/40 backdrop-blur-2xl border-2 border-white/30 rounded-3xl p-8">
        {/* Gradient orb */}
        <div className="absolute -top-20 -right-20 w-64 h-64 opacity-20">
          <div className={`w-full h-full rounded-full bg-gradient-to-br ${level.color} blur-3xl`} />
        </div>
        
        <div className="relative z-10">
          {zone && (
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <span className="text-sm font-medium text-gray-600">{zone}</span>
            </div>
          )}
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${level.color} shadow-lg flex items-center justify-center`}
              >
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
                />
              </motion.div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  Qualité de l'air
                </p>
                <h2 className={`text-4xl font-bold ${level.textColor}`}>
                  {level.label}
                </h2>
              </div>
            </div>
            
            <div className={`${level.bgColor} rounded-2xl p-4 border border-white/20`}>
              <p className={`text-sm ${level.textColor} leading-relaxed`}>
                {level.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}