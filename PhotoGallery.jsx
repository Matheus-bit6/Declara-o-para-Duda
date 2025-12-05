import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Camera, ImagePlus } from 'lucide-react';

const photos = [
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6930cc11b31438f46dc6bfbe/3055511c0_IMG_20251204_200501.jpg",
    caption: "Linda demais ❤️"
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6930cc11b31438f46dc6bfbe/9d0ff8da6_IMG_20251204_200532.jpg",
    caption: "Esse olhar... 💕"
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6930cc11b31438f46dc6bfbe/3855fcf53_IMG_20251204_200556.jpg",
    caption: "Talentosa demais 🌟"
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6930cc11b31438f46dc6bfbe/46f20614c_IMG_20251204_200623.jpg",
    caption: "Perfeita 🌸"
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6930cc11b31438f46dc6bfbe/a2c2594b6_IMG_20251204_200647.jpg",
    caption: "Me perco na sua vista 💖"
  }
];

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  
  // Filtra fotos que têm URL
  const validPhotos = photos.filter(photo => photo.url && photo.url.trim() !== '');

  // Se não houver fotos, mostra mensagem
  if (validPhotos.length === 0) {
    return (
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 
            className="font-serif text-3xl md:text-5xl text-rose-800 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Você em Fotos
          </h2>
          <p className="text-rose-600/70 text-lg">Cada uma mais linda que a outra</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border-2 border-dashed border-rose-200 text-center">
            <div className="p-4 bg-rose-100 rounded-full w-fit mx-auto mb-6">
              <ImagePlus className="w-10 h-10 text-rose-400" />
            </div>
            <h3 className="text-rose-700 text-xl font-medium mb-3">
              Fotos da Duda
            </h3>
            <p className="text-rose-500/80">
              Envie as fotos no chat para adicionar aqui 📸
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/30 to-white" />
      
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative z-10"
        >
          <h2 
            className="font-serif text-3xl md:text-5xl text-rose-800 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Você em Fotos
          </h2>
          <p className="text-rose-600/70 text-lg">Cada uma mais linda que a outra</p>
        </motion.div>
  
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          <AnimatePresence>
            {validPhotos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg"
                onClick={() => setSelectedPhoto(photo)}
              >
                <img 
                  src={photo.url} 
                  alt={photo.caption}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
  
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full"
              >
                <img 
                  src={selectedPhoto.url} 
                  alt={selectedPhoto.caption}
                  className="w-full rounded-lg"
                />
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
                <p className="text-white text-center mt-4 text-lg">
                  {selectedPhoto.caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
          );
        }