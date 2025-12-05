import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';

export default function HeroSection({ onContinue }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          className="mb-8"
        >
          <Heart className="w-12 h-12 mx-auto text-rose-300 fill-rose-200" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl text-rose-800 mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Duda, isso é pra você
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="text-rose-600/80 text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed"
        >
          Um cantinho pra dizer o que as palavras travam no mundo real.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="group relative px-8 py-4 bg-gradient-to-r from-rose-200 to-rose-300 text-rose-800 rounded-full font-medium text-lg shadow-lg shadow-rose-200/50 hover:shadow-xl hover:shadow-rose-300/50 transition-all duration-300"
        >
          <span className="relative z-10">Clique pra continuar</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-rose-300 to-rose-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-rose-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}