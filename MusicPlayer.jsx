import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Tenta tocar automaticamente ao carregar
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay bloqueado pelo navegador, aguarda interação
            const handleFirstInteraction = () => {
              audioRef.current?.play()
                .then(() => setIsPlaying(true))
                .catch(() => {});
              document.removeEventListener('click', handleFirstInteraction);
              document.removeEventListener('touchstart', handleFirstInteraction);
            };
            document.addEventListener('click', handleFirstInteraction);
            document.addEventListener('touchstart', handleFirstInteraction);
          });
      }
    };
    
    playAudio();
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Ambient music - royalty free romantic piano */}
      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
      />

<motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={togglePlay}
        className={`
          relative w-14 h-14 rounded-full shadow-lg
          flex items-center justify-center
          transition-all duration-300
          ${isPlaying 
            ? 'bg-gradient-to-br from-rose-400 to-rose-500 text-white shadow-rose-300/50' 
            : 'bg-white/90 backdrop-blur-sm text-rose-500 border border-rose-200/50 shadow-rose-100/50'
          }
        `}
      >
        {isPlaying ? (
          <>
            <Pause className="w-5 h-5" />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-rose-300"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </>
        ) : (
          <Play className="w-5 h-5 ml-0.5" />
        )}
      </motion.button>
    </motion.div>
  );
}