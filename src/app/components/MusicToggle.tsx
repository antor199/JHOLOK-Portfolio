import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

export function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, you would control actual audio playback here
    // For now, this is just a UI toggle
  };

  return (
    <motion.button
      onClick={toggleMusic}
      className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-gradient-to-br from-orange-600 to-orange-500 rounded-full flex items-center justify-center shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Ripple Effect */}
      {isPlaying && (
        <>
          <motion.div
            className="absolute inset-0 border-2 border-orange-500 rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 border-2 border-orange-500 rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </>
      )}

      {/* Icon */}
      <motion.div
        animate={{ rotate: isPlaying ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <VolumeX className="w-6 h-6 text-white" />
        )}
      </motion.div>

      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-zinc-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap">
          {isPlaying ? 'Mute Music' : 'Play Ambient Music'}
        </div>
      </div>
    </motion.button>
  );
}
