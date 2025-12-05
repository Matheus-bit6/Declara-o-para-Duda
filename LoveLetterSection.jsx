import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Heart } from 'lucide-react';

export default function LoveLetterSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 via-white to-rose-50/30" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-rose-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto relative z-10"
      >
        {/* Letter container */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-rose-200/30 border border-rose-100 p-8 md:p-12 relative"
        >
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-200 to-rose-300 transform rotate-45 translate-x-16 -translate-y-16" />
          </div>

          {/* Feather icon */}
          <motion.div
            initial={{ rotate: -20, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="p-4 bg-gradient-to-br from-rose-100 to-rose-200 rounded-full">
              <Feather className="w-8 h-8 text-rose-500" />
            </div>
          </motion.div>

          {/* Letter header */}
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-rose-800 text-center mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Uma Carta pra Você
          </motion.h2>

          {/* Letter content */}
          <div className="space-y-6 text-rose-700/90 text-lg md:text-xl leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-rose-500 italic"
            >
              Duda,
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Talvez pareça cedo. E eu entendo isso. Mas o que eu sinto por você é claro, sincero e forte — e eu não queria guardar só pra mim.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              viewport={{ once: true }}
            >
                          Eu gosto de você de um jeito que não passa, não diminui, não muda com o tempo. Na verdade, só cresce. <span className="text-rose-500 font-medium">Eu amo você</span>, e cada detalhe seu me marca de um jeito que eu não consigo ignorar.
                            </motion.p>
                      </div>
                    </motion.div>
                  </motion.div>
                </section>
              );
            }