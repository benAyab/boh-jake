import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, XCircle, X } from 'lucide-react';
import  Button  from '../ui/Button';

const alertConfig = {
  warning: {
    icon: AlertTriangle,
    bg: 'bg-yellow-500/10 border-yellow-500/30',
    text: 'text-yellow-800',
    iconColor: 'text-yellow-600'
  },
  danger: {
    icon: AlertCircle,
    bg: 'bg-orange-500/10 border-orange-500/30',
    text: 'text-orange-800',
    iconColor: 'text-orange-600'
  },
  critical: {
    icon: XCircle,
    bg: 'bg-red-500/10 border-red-500/30',
    text: 'text-red-800',
    iconColor: 'text-red-600'
  }
};

export default function AlertBanner({ alerts, onDismiss }) {
  if (!alerts || alerts.length === 0) return null;
  
  return (
    <AnimatePresence>
      {alerts.map((alert, index) => {
        const config = alertConfig[alert.level] || alertConfig.warning;
        const Icon = config.icon;
        
        return (
          <motion.div
            key={alert.id || index}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`relative overflow-hidden backdrop-blur-xl border-2 rounded-2xl p-4 mb-3 ${config.bg}`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-xl ${config.bg}`}>
                <Icon className={`w-5 h-5 ${config.iconColor}`} />
              </div>
              
              <div className="flex-1">
                <h4 className={`font-semibold mb-1 ${config.text}`}>
                  {alert.title}
                </h4>
                <p className={`text-sm ${config.text} opacity-90`}>
                  {alert.message}
                </p>
              </div>
              
              {onDismiss && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDismiss(alert.id || index)}
                  className="h-8 w-8 rounded-lg hover:bg-white/20"
                >
                  <X className={`w-4 h-4 ${config.iconColor}`} />
                </Button>
              )}
            </div>
            
            {/* Animated border pulse */}
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`absolute inset-0 border-2 rounded-2xl ${config.bg.split(' ')[1]}`}
            />
          </motion.div>
        );
      })}
    </AnimatePresence>
  );
}