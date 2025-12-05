import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Home, Sun, Moon, Flower2 } from 'lucide-react';

const phrases = [
  {
    text: "Seu sorriso corrige até meus dias tortos.",
    icon: Sun,
    gradient: "from-rose-100 to-pink-100"
  },
  {
    text: "Se existir paz em alguém, deve ser em você.",
    icon: Moon,
    gradient: "from-pink-100 to-rose-100"
  },
  {
    text: "Tem gente que é lar… você é endereço fixo.",
    icon: Home,
    gradient: "from-rose-100 to-amber-50"
  },
  {
    text: "Você me faz acreditar que coisas boas existem.",
    icon: Star,
    gradient: "from-amber-50 to-rose-100"
  },
  {
    text: "Cada momento com você vira memória favorita.",
    icon: Heart,
    gradient: "from-rose-100 to-pink-100"
  },
  {
    text: "Você é a poesia que eu nunca soube escrever.",
    icon: Flower2,
    gradient: "from-pink-100 to-rose-100"
  }
];

export default function MomentsCards() {
  return (
    <section className="min-h-screen py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 
          className="font-serif text-3xl md:text-4xl text-rose-800 mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Momentos & Sentimentos
        </h2>
        <p className="text-rose-600/70">Pequenas verdades sobre você</p>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {phrases.map((phrase, index) => {
          const Icon = phrase.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className={`
                group relative p-8 rounded-3xl 
                bg-gradient-to-br ${phrase.gradient}
                border border-rose-200/50
                shadow-lg shadow-rose-100/50
                hover:shadow-2xl hover:shadow-rose-200/50
                transition-shadow duration-500
                cursor-default
              `}
            >
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="mb-6"
              >
                <Icon className="w-8 h-8 text-rose-400 group-hover:text-rose-500 transition-colors duration-300" />
              </motion.div>

              <p className="text-rose-700 text-lg leading-relaxed font-light italic">
                "{phrase.text}"
              </p>

              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-rose-300 to-rose-400 rounded-full group-hover:w-1/2 transition-all duration-500"
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}