import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ClipboardCheck, MessageSquare, ShieldAlert, MapPin, Sparkles, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';
import { Pet } from '../types';

interface PetDetailModalProps {
  pet: Pet | null;
  onClose: () => void;
  onAdoptClick: (pet: Pet) => void;
}

export default function PetDetailModal({ pet, onClose, onAdoptClick }: PetDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!pet) return null;

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev === pet.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? pet.images.length - 1 : prev - 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal content body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-[#fdfbf7] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl z-10 border border-orange-100 flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/10 hover:bg-slate-900/20 text-slate-800 transition-colors cursor-pointer"
            title="關閉"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left / Upper Side: Main image view + gallery list */}
          <div className="md:w-1/2 p-6 flex flex-col gap-4 border-r border-orange-50">
            {/* Main view frame */}
            <div className="relative aspect-square md:aspect-4/3 w-full rounded-2xl bg-slate-100 overflow-hidden shadow-xs">
              <img
                referrerPolicy="no-referrer"
                src={pet.images[activeImageIdx]}
                alt={`${pet.name} detailed pic`}
                className="w-full h-full object-cover"
              />
              
              {pet.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md text-gray-700 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md text-gray-700 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Carousel Thumbnails */}
            {pet.images.length > 1 && (
              <div className="flex gap-2 justify-center py-1">
                {pet.images.map((imgUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIdx(index)}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                      index === activeImageIdx ? 'border-brand-coral scale-105 shadow-xs' : 'border-slate-200 opacity-70'
                    }`}
                  >
                    <img referrerPolicy="no-referrer" src={imgUrl} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Pet Quick Specs Card */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="p-3 bg-white border border-amber-50 rounded-2xl flex flex-col items-center">
                <span className="text-xs text-gray-400">體型大小</span>
                <span className="text-sm font-bold text-gray-700">{pet.size}</span>
              </div>
              <div className="p-3 bg-white border border-amber-50 rounded-2xl flex flex-col items-center">
                <span className="text-xs text-gray-400">登入地點</span>
                <span className="text-sm font-bold text-gray-700 flex items-center gap-0.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-coral shrink-0" />
                  {pet.shelterLocation.replace('收容所', '').replace('貓閣', '').substring(0, 6)}
                </span>
              </div>
            </div>
          </div>

          {/* Right / Lower Side: Core details list */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Name & Gender tag */}
              <div className="flex items-center gap-3 mb-2 mt-4 md:mt-0">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    pet.type === 'dog' ? 'bg-amber-100 text-amber-800' : 'bg-orange-100 text-orange-800'
                  }`}
                >
                  {pet.type === 'dog' ? '🐶 汪星人' : '🐱 喵星人'}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    pet.gender === 'BOY' ? 'bg-blue-100 text-blue-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {pet.gender === 'BOY' ? '男生 ♂' : '女生 ♀'}
                </span>
              </div>

              <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight mb-4">
                {pet.name}
              </h2>

              {/* Specifications block */}
              <div className="space-y-2 mb-6">
                <div className="flex py-2 border-b border-orange-100 text-sm">
                  <span className="w-24 font-bold text-gray-500">品種品種：</span>
                  <span className="font-semibold text-gray-800">{pet.breed}</span>
                </div>
                <div className="flex py-2 border-b border-orange-100 text-sm">
                  <span className="w-24 font-bold text-gray-500">毛孩年齡：</span>
                  <span className="font-semibold text-gray-800">{pet.age}</span>
                </div>
                <div className="flex py-2 border-b border-orange-100 text-sm">
                  <span className="w-24 font-bold text-gray-500">安置收容：</span>
                  <span className="font-semibold text-gray-800">{pet.shelterLocation}</span>
                </div>
              </div>

              {/* Personality stamps */}
              <div className="mb-6">
                <h4 className="text-sm font-extrabold text-gray-600 mb-2.5 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-brand-yellow" />
                  個性特質
                </h4>
                <div className="flex flex-wrap gap-2">
                  {pet.personality.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-yellow-100/70 border border-yellow-200 text-amber-900 rounded-xl text-xs font-bold"
                    >
                      🌱 {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Health conditions segment */}
              <div className="mb-6 bg-[#f3faf5] border border-emerald-100 p-4 rounded-2xl">
                <h4 className="text-sm font-extrabold text-brand-green-text mb-1.5 flex items-center gap-1">
                  <ShieldAlert className="w-4 h-4" />
                  健康與照護說明
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {pet.healthStatus}
                </p>
              </div>

              {/* Description body */}
              <div className="mb-6">
                <h4 className="text-sm font-extrabold text-gray-600 mb-2.5 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-brand-coral" />
                  毛孩的溫馨故事
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap bg-white/70 p-4 rounded-2xl border border-amber-50">
                  {pet.description}
                </p>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="pt-4 border-t border-orange-100/60 mt-4 flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-sm font-bold cursor-pointer transition-colors"
                id="modal-close-back"
              >
                返回列表
              </button>
              <button
                onClick={() => onAdoptClick(pet)}
                className="flex-1 py-3.5 bg-brand-coral hover:bg-brand-coral-hover text-white rounded-2xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-brand-coral/20 hover:shadow-lg transition-all"
                id="modal-adopt-btn"
              >
                <ClipboardCheck className="w-4 h-4" />
                我想帶 {pet.name.split(' (')[0]} 回家！(我想認養)
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
