import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import ParticlesBackground from '@/components/duda/ParticlesBackground';
import HeroSection from '@/components/duda/HeroSection';
import MeaningSection from '@/components/duda/MeaningSection';
import LoveLetterSection from '@/components/duda/LoveLetterSection';
import ReasonsSection from '@/components/duda/ReasonsSection';
import TimelineSection from '@/components/duda/TimelineSection';
import MomentsCards from '@/components/duda/MomentsCards';
import PhotoGallery from '@/components/duda/PhotoGallery';
import FinalDeclaration from '@/components/duda/FinalDeclaration';
import MusicPlayer from '@/components/duda/MusicPlayer';

export default function Home() {
  const contentRef = useRef(null);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50 overflow-x-hidden">
      {/* Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');
          
          body {
            font-family: 'Inter', sans-serif;
          }
          
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: #fdf2f8;
          }
          
          ::-webkit-scrollbar-thumb {
            background: #fecdd3;
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: #fda4af;
          }
        `}
      </style>

      {/* Particles Background */}
      <ParticlesBackground />

      {/* Hero Section */}
      <HeroSection onContinue={scrollToContent} />

      {/* Main Content */}
      <div ref={contentRef}>
        <MeaningSection />
        <LoveLetterSection />
        <ReasonsSection />
        <TimelineSection />
        <MomentsCards />
        <PhotoGallery />
        <FinalDeclaration />
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-12 text-center"
      >
        <p className="text-rose-400/60 text-sm">
          Feito com 💕 pra você, Duda
        </p>
      </motion.footer>

      {/* Music Player */}
      <MusicPlayer />
    </div>
  );
}