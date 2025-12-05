import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function MeaningSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-2xl mx-auto text-center">

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          viewport={{ once: true }}
          className="mb-10">

          <Sparkles className="w-10 h-10 mx-auto text-amber-400" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-4xl text-rose-800 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}>

          O que você significa
        </motion.h2>

                <div className="space-y-8 text-rose-700/90 text-lg md:text-xl leading-relaxed">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    Tem pessoas que chegam na vida da gente
                    <span className="text-rose-500 font-medium"> sem avisar</span>,
                    e de repente tudo faz mais sentido.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    Duda, você é desse tipo raro.
                    <br />
                    O tipo que <span className="italic">ilumina</span> o dia sem nem perceber.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    Sua presença transforma o comum em especial,
                    <br />
                    o silêncio em conforto,
                    <br />
                    e o dia a dia em algo que vale a pena.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    E é por isso que você significa tanto.
                  </motion.p>
                </div>
              </motion.div>
            </section>
          );
        }
 