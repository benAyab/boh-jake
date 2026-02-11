import React from 'react';
import { motion } from 'framer-motion';
import Card  from '../ui/Card';
import { AlertTriangle, Wind, Droplets, Thermometer, Cloud } from 'lucide-react';

const metricIcons = {
  pm25: Wind,
  co2: Cloud,
  cov: AlertTriangle,
  temperature: Thermometer,
  humidity: Droplets
};

const metricLabels = {
  pm25: 'PM2.5',
  co2: 'CO₂',
  cov: 'COV',
  temperature: 'Température',
  humidity: 'Humidité'
};

const metricUnits = {
  pm25: 'µg/m³',
  co2: 'ppm',
  cov: 'ppb',
  temperature: '°C',
  humidity: '%'
};

const getMetricColor = (type, value) => {
  switch(type) {
    case 'pm25':
      if (value <= 12) return 'text-emerald-500 bg-emerald-500/10';
      if (value <= 35) return 'text-green-500 bg-green-500/10';
      if (value <= 55) return 'text-yellow-500 bg-yellow-500/10';
      if (value <= 150) return 'text-orange-500 bg-orange-500/10';
      return 'text-red-500 bg-red-500/10';
    case 'co2':
      if (value <= 600) return 'text-emerald-500 bg-emerald-500/10';
      if (value <= 1000) return 'text-green-500 bg-green-500/10';
      if (value <= 1500) return 'text-yellow-500 bg-yellow-500/10';
      if (value <= 2000) return 'text-orange-500 bg-orange-500/10';
      return 'text-red-500 bg-red-500/10';
    case 'cov':
      if (value <= 100) return 'text-emerald-500 bg-emerald-500/10';
      if (value <= 300) return 'text-green-500 bg-green-500/10';
      if (value <= 500) return 'text-yellow-500 bg-yellow-500/10';
      if (value <= 1000) return 'text-orange-500 bg-orange-500/10';
      return 'text-red-500 bg-red-500/10';
    case 'temperature':
      return 'text-blue-500 bg-blue-500/10';
    case 'humidity':
      return 'text-cyan-500 bg-cyan-500/10';
    default:
      return 'text-gray-500 bg-gray-500/10';
  }
};

export default function MetricCard({ type, value, trend }) {
  const Icon = metricIcons[type];
  const colorClasses = getMetricColor(type, value);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="relative overflow-hidden bg-white/40 backdrop-blur-xl border-white/20 hover:bg-white/50 transition-all duration-300">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-2xl ${colorClasses}`}>
              <Icon className="w-6 h-6" />
            </div>
            {trend && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  trend > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                }`}
              >
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </motion.div>
            )}
          </div>
          
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-600">
              {metricLabels[type]}
            </p>
            <div className="flex items-baseline gap-2">
              <motion.p
                key={value}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl font-bold text-gray-900"
              >
                {typeof value === 'number' ? value.toFixed(1) : value}
              </motion.p>
              <span className="text-sm font-medium text-gray-500">
                {metricUnits[type]}
              </span>
            </div>
          </div>
        </div>
        
        {/* Decorative gradient line */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${colorClasses.split(' ')[1].replace('/10', '')}`} />
      </Card>
    </motion.div>
  );
}