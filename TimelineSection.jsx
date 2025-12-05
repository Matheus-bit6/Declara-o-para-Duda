import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, MessageCircleHeart, Sparkles } from 'lucide-react';

const moments = [
  {
    icon: Sparkles,
    title: "Quando te conheci",
    text: "Algo me disse que você era diferente. E eu tava certo."
  },
  {
    icon: MessageCircleHeart,
    title: "Nossas conversas",
    text: "Cada mensagem, cada risada compartilhada... tudo guardado no coração."
  },
  {
    icon: Heart,
    title: "O momento que percebi",
    text: "Que você tinha se tornado especial demais pra mim."
  },
  {
    icon: Calendar,
    title: "Hoje",
    text: "Criando isso pra você saber o quanto importa pra mim."
  }
];

export default function TimelineSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/30 via-white to-rose-50/30" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-20 relative z-10"
      >
        <h2 
          className="font-serif text-3xl md:text-5xl text-rose-800 mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Nossa História
        </h2>
        <p className="text-rose-600/70 text-lg">Pequenos momentos que significam tudo</p>
      </motion.div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Timeline line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose-200 via-rose-300 to-rose-200" />

        {moments.map((moment, index) => {
          const Icon = moment.icon;
          const isLeft = index % 2 === 0;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                viewport={{ once: true }}
                className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10"
              >
                <div className="w-4 h-4 bg-rose-400 rounded-full border-4 border-white shadow-lg" />
              </motion.div>

              {/* Content */}
              <div className={`ml-20 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg shadow-rose-100/40 border border-rose-100"
                >
                                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                                      <div className="p-2 bg-rose-100 rounded-lg">
                                        <Icon className="w-5 h-5 text-rose-600" />
                                      </div>
                                      <h3 className="text-lg font-semibold text-rose-800">{moment.title}</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{moment.text}</p>
                                  </motion.div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </section>
                    );
                  }
