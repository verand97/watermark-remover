'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toasts() {
  const toasts = useStore((state) => state.toasts);
  const removeToast = useStore((state) => state.removeToast);

  return (
    <div className="fixed bottom-6 right-6 z-9999 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let borderClass = 'border-neon-purple/20';
          let iconColor = 'text-neon-purple';

          if (toast.type === 'success') {
            Icon = CheckCircle;
            borderClass = 'border-lime-green/20';
            iconColor = 'text-lime-green';
          } else if (toast.type === 'error') {
            Icon = AlertCircle;
            borderClass = 'border-red-500/20';
            iconColor = 'text-red-500';
          } else if (toast.type === 'warning') {
            Icon = AlertCircle;
            borderClass = 'border-amber-500/20';
            iconColor = 'text-amber-500';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl glass-panel ${borderClass} shadow-xl backdrop-blur-md`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${iconColor}`} />
                <span className="text-sm font-medium text-white">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-zinc-500 hover:text-white transition-colors ml-3 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
