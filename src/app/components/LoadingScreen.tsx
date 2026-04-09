import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">
        {/* Animated Om Symbol */}
        <motion.div
          className="text-9xl text-orange-500 mb-8"
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
            textShadow: [
              "0 0 20px rgba(255, 153, 51, 0.5)",
              "0 0 60px rgba(255, 153, 51, 0.8)",
              "0 0 20px rgba(255, 153, 51, 0.5)"
            ]
          }}
          transition={{ 
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            textShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          ॐ
        </motion.div>

        {/* Loading Text */}
        <motion.h2
          className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          JHOLOK
        </motion.h2>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-zinc-900 rounded-full overflow-hidden mx-auto mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 to-yellow-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Loading Percentage */}
        <motion.p
          className="text-zinc-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {progress}%
        </motion.p>

        {/* Spiritual Quote */}
        <motion.p
          className="text-zinc-600 text-xs mt-8 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          "तत्त्वमसि" - Thou Art That
        </motion.p>
      </div>
    </motion.div>
  );
}
