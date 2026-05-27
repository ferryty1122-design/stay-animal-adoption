import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronLeft, ChevronRight, Activity, MapPin, Sparkles, Footprints, Clock } from 'lucide-react';
import { Pet } from '../types';

interface PetCardProps {
  key?: string;
  pet: Pet;
  onAdoptClick: (pet: Pet) => void;
  onDetailClick: (pet: Pet) => void;
}

export default function PetCard({ pet, onAdoptClick, onDetailClick }: PetCardProps) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(-1);
    setCurrentImgIndex((prev) => (prev === 0 ? pet.images.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(1);
    setCurrentImgIndex((prev) => (prev === pet.images.length - 1 ? 0 : prev + 1));
  };

  const selectImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(index > currentImgIndex ? 1 : -1);
    setCurrentImgIndex(index);
  };

  // Variants for image animation
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <motion.div
      id={`pet-card-${pet.id}`}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl overflow-hidden border border-amber-100 flex flex-col justify-between shadow-xs hover:shadow-xl transition-shadow duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Photo Carousel Area */}
      <div className="relative h-64 w-full bg-slate-100 overflow-hidden group">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            referrerPolicy="no-referrer"
            key={currentImgIndex}
            src={pet.images[currentImgIndex]}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 w-full h-full object-cover cursor-pointer"
            onClick={() => onDetailClick(pet)}
            alt={`${pet.name} photo`}
          />
        </AnimatePresence>

        {/* Floating Animal Badge */}
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm text-amber-700">
          <Footprints className="w-3.5 h-3.5" />
          <span>{pet.breed.split(' (')[0]}</span>
        </div>

        {/* Floating Heart Overlay */}
        <button
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-xs text-brand-coral hover:bg-brand-coral hover:text-white transition-colors shadow-xs"
          onClick={(e) => {
            e.stopPropagation();
            onAdoptClick(pet);
          }}
          title="我想認養"
        >
          <Heart className="w-4 h-4 fill-current" />
        </button>

        {/* Navigation Arrows */}
        {pet.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white p-1 rounded-full text-slate-700 shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white p-1 rounded-full text-slate-700 shadow-xs cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Indicator dots */}
        {pet.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1 bg-black/20 backdrop-blur-xs px-2 py-1 rounded-full">
            {pet.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => selectImage(idx, e)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentImgIndex ? 'bg-white w-4' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        {/* Name and Gender Row */}
        <div className="flex items-center justify-between mb-3">
          <h3
            className="text-2xl font-bold font-sans text-gray-800 hover:text-brand-coral cursor-pointer transition-colors"
            onClick={() => onDetailClick(pet)}
          >
            {pet.name}
          </h3>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold leading-none ${
              pet.gender === 'BOY'
                ? 'bg-blue-50 text-blue-600'
                : 'bg-rose-50 text-rose-600'
            }`}
          >
            {pet.gender === 'BOY' ? '♂ 男生' : '♀ 女生'}
          </span>
        </div>

        {/* Vital Stats Section */}
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4 bg-orange-50/50 p-2.5 rounded-2xl">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-brand-yellow shrink-0" />
            <span>年齡：{pet.age}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-brand-coral shrink-0" />
            <span className="truncate">{pet.shelterLocation}</span>
          </div>
        </div>

        {/* Health status summary */}
        <div className="mb-4 bg-emerald-50/50 border border-emerald-100/50 p-3 rounded-2xl text-xs text-gray-600 flex items-start gap-2">
          <Activity className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
          <p className="line-clamp-2 leading-relaxed">
            <span className="font-semibold text-green-800">健康狀況：</span>
            {pet.healthStatus}
          </p>
        </div>

        {/* Quick Personality Traits */}
        <div className="flex flex-wrap gap-1.5 mb-5 h-14 overflow-hidden">
          {pet.personality.map((tag, i) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.05 }}
              className="px-2.5 py-1 bg-yellow-100/70 border border-yellow-200 text-amber-800 rounded-lg text-xs font-semibold flex items-center gap-0.5"
            >
              <Sparkles className="w-3 h-3 text-brand-yellow shrink-0" />
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Description snippet */}
        <p className="text-sm text-gray-500 line-clamp-2 mb-6 leading-relaxed">
          {pet.description}
        </p>

        {/* Action Buttons Row */}
        <div className="flex gap-2.5 mt-auto">
          <button
            onClick={() => onDetailClick(pet)}
            className="flex-1 py-3 text-sm font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-2xl cursor-pointer transition-colors text-center"
          >
            更多故事
          </button>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onAdoptClick(pet)}
            className="flex-1 py-3 bg-brand-coral text-white hover:bg-brand-coral-hover text-sm font-bold rounded-2xl cursor-pointer shadow-md shadow-brand-coral/20 hover:shadow-lg transition-all flex items-center justify-center gap-1"
          >
            <Heart className="w-4 h-4" />
            我想認養
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
