import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function FinalDeclaration() {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center px-6 py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-50/50 to-rose-100/30" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut"
              }}
            >
              <Heart className="w-16 h-16 mx-auto text-rose-400 fill-rose-300" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <h2
          className="font-serif text-3xl md:text-5xl text-rose-800 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Duda...
        </h2>

        <div className="space-y-6 text-rose-700/90 text-xl md:text-2xl leading-relaxed font-light">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Eu só queria que você soubesse.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-rose-800 font-normal"
          >
            Você é <span className="text-rose-500 italic">especial</span> pra mim.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Muito mais do que imagina.
          </motion.p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        viewport={{ once: true }}
        className="mt-16 flex justify-center gap-2"
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -5, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: i * 0.3
            }}
          >
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}