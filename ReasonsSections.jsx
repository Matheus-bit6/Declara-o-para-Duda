import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Moon, Sun, Coffee, Music, Smile, Eye, HandHeart } from 'lucide-react';

const reasons = [
  {
    icon: Smile,
    title: "Seu sorriso",
    text: "Ilumina qualquer ambiente e faz meu coração acelerar"
  },
  {
    icon: Eye,
    title: "Seu olhar",
    text: "Tem algo mágico que me prende toda vez"
  },
  {
    icon: HandHeart,
    title: "Seu carinho",
    text: "O jeitinho que você cuida de quem ama"
  },
  {
    icon: Star,
    title: "Sua força",
    text: "Como você enfrenta tudo com coragem"
  },
  {
    icon: Sparkles,
    title: "Sua luz",
    text: "Você brilha sem nem perceber"
  },
  {
    icon: Moon,
    title: "Sua calma",
    text: "Perto de você eu encontro paz"
  },
  {
    icon: Sun,
    title: "Sua energia",
    text: "Você transforma qualquer dia comum em especial"
  },
  {
    icon: Music,
    title: "Sua risada",
    text: "O som mais bonito que eu já ouvi"
  },
  {
    icon: Coffee,
    title: "Sua companhia",
    text: "Os melhores momentos são do seu lado"
  },
  {
    icon: Heart,
    title: "Você inteira",
    text: "Cada detalhe, cada imperfeição perfeita"
  }
];

export default function ReasonsSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/50 to-white" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <Heart className="w-12 h-12 mx-auto text-rose-400 fill-rose-300" />
        </motion.div>
        
        <h2 
          className="font-serif text-3xl md:text-5xl text-rose-800 mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          10 Motivos Pra Te Admirar
        </h2>
            <p className="text-rose-600/70 text-lg">E olha que a lista é muito maior...</p>
          </motion.div>
    
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-rose-200/50"
                >
                  <Icon className="w-8 h-8 text-rose-400 mb-3" />
                  <h3 className="font-serif text-lg text-rose-800 mb-2">{reason.title}</h3>
                  <p className="text-rose-600/70 text-sm">{reason.text}</p>
                </motion.div>
              );
            })}
              </div>
            </section>
          );
        }