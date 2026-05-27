import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Search, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  BookOpen, 
  ShieldCheck, 
  Map, 
  Calendar, 
  Send,
  HelpCircle,
  FileHeart,
  ChevronRight,
  Smile,
  Cat,
  Dog,
  Compass,
  X
} from 'lucide-react';

import { Pet, AdoptionApplication } from './types';
import { INITIAL_PETS } from './data';
import PetCard from './components/PetCard';
import PetDetailModal from './components/PetDetailModal';
import AdoptionFormModal from './components/AdoptionFormModal';

export default function App() {
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [filterType, setFilterType] = useState<'all' | 'dog' | 'cat'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected pet contexts for modals
  const [selectedPetForDetail, setSelectedPetForDetail] = useState<Pet | null>(null);
  const [selectedPetForForm, setSelectedPetForForm] = useState<Pet | null>(null);

  // Adoption application state (backed by localStorage)
  const [applications, setApplications] = useState<AdoptionApplication[]>([]);
  const [showAppList, setShowAppList] = useState(false);

  // Form states for general guestbook / contact form at bottom
  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Load applications from localStorage on initial build
  useEffect(() => {
    const saved = localStorage.getItem('pet_adoption_applications');
    if (saved) {
      try {
        setApplications(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved applications', e);
      }
    }
  }, []);

  // Save new application
  const handleNewAdoptionSubmit = (app: AdoptionApplication) => {
    const updated = [app, ...applications];
    setApplications(updated);
    localStorage.setItem('pet_adoption_applications', JSON.stringify(updated));
    setSelectedPetForForm(null); // Close application form modal
    
    // Auto-scroll to visual feedback or open application sidebar
    setTimeout(() => {
      setShowAppList(true);
    }, 1200);
  };

  // Filter application list
  const filteredPets = pets.filter((pet) => {
    const matchesFilter = filterType === 'all' || pet.type === filterType;
    const matchesSearch = 
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.personality.some(p => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pet.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div id="adoption-app-root" className="min-h-screen bg-[#fdfaf6] selection:bg-brand-coral/20 selection:text-brand-coral">
      
      {/* 1. Header/Logo bar */}
      <header className="sticky top-0 z-30 bg-[#fdfaf6]/90 backdrop-blur-md border-b border-orange-100/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => {
              setFilterType('all');
              setSearchQuery('');
            }}
          >
            <div className="w-11 h-11 bg-orange-100 text-brand-coral rounded-2xl flex items-center justify-center shadow-xs">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight font-sans flex items-center gap-1.5">
                <span>萌寵尋家記</span>
                <span className="text-xs bg-brand-coral text-white px-2 py-0.5 rounded-full font-bold">Adoption</span>
              </h1>
              <p className="text-[10px] text-amber-800 font-extrabold tracking-wide uppercase">Happy Tails Sanctuary</p>
            </div>
          </motion.div>

          {/* Navigation link / My applications status */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const el = document.getElementById('how-it-works-sec');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-bold text-slate-600 hover:text-brand-coral transition-all cursor-pointer"
            >
              領養指南
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('contact-us-sec');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-bold text-slate-600 hover:text-brand-coral transition-all cursor-pointer"
            >
              聯絡我們
            </button>
            
            {/* Real-time application tracker button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAppList(!showAppList)}
              className="relative px-4 py-2.5 rounded-2xl bg-white border border-amber-200 text-xs font-extrabold text-amber-900 cursor-pointer flex items-center gap-1.5 shadow-xs hover:border-brand-coral/40"
              id="my-applications-btn"
            >
              <FileHeart className="w-4 h-4 text-brand-coral" />
              <span>我的認養申請</span>
              {applications.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-brand-coral text-white text-[10px] font-black rounded-full flex items-center justify-center animate-bounce">
                  {applications.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* 2. Floating Application Drawer (Sidebar) */}
      <AnimatePresence>
        {showAppList && (
          <div className="fixed inset-0 z-40 flex justify-end">
            {/* Sidebar background mask */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAppList(false)}
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs"
            />
            {/* Drawer sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-md bg-[#faf8f4] h-full shadow-2xl z-10 p-6 flex flex-col border-l border-amber-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-orange-100 mb-6">
                <div className="flex items-center gap-2">
                  <FileHeart className="w-5 h-5 text-brand-coral" />
                  <h3 className="font-sans font-black text-lg text-slate-800">我們的愛心領養申請單</h3>
                </div>
                <button
                  onClick={() => setShowAppList(false)}
                  className="p-1.5 hover:bg-orange-50 rounded-full text-gray-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {applications.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <Heart className="w-12 h-12 mx-auto stroke-1 text-amber-200 mb-3" />
                    <p className="text-sm font-semibold">目前還沒有申請紀錄唷！</p>
                    <p className="text-xs text-gray-400 mt-1">選定您心儀的毛孩，點擊「我想認養」開始吧！</p>
                  </div>
                ) : (
                  applications.map((app, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white border border-amber-100 p-4 rounded-2xl shadow-xs hover:border-brand-coral/30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-gray-400">已提交申請</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-blue-600 animate-pulse">
                          ⏳ 審核中
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-800 text-sm mb-1">
                        對象毛孩：<span className="text-brand-coral">{app.petName}</span>
                      </h4>
                      <p className="text-xs text-gray-500">申請人姓名：{app.name}</p>
                      <p className="text-xs text-gray-500">聯絡電話：{app.phone}</p>
                      <p className="text-xs text-gray-500">居住狀態：{app.housing.substring(0, 10)}...</p>
                      <div className="mt-3 bg-slate-50 p-2.5 rounded-lg text-xs italic text-gray-600">
                        "{app.reason}"
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-orange-100 mt-6 bg-orange-50/40 p-4 rounded-2xl">
                <p className="text-xs text-slate-500 leading-relaxed">
                  💡 <span className="font-bold text-slate-700">溫馨提醒：</span>送出申請後，請保持您的電話接通狀況，志工們很快會透過行動電話與您進一步取得聯繫。
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Hero / Welcome banner */}
      <section className="relative overflow-hidden pt-12 pb-20 px-6 bg-gradient-to-b from-orange-50/70 via-[#fdfaf6] to-[#fdfaf6]">
        {/* Adorable floating cloud circles */}
        <div className="absolute top-10 left-10 w-44 h-44 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full bg-brand-coral/10 blur-3xl" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          {/* Tagline sticker with animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-yellow-100 text-amber-800 rounded-full text-xs font-black mb-6 border border-yellow-200"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>2026 暖心夏季好家募集計劃</span>
          </motion.div>

          {/* Slogan */}
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-slate-800 leading-tight mb-6 font-sans"
          >
            不只是認養，<br className="sm:hidden" />
            更是遇見<span className="text-brand-coral relative inline-block mx-1">
              一輩子的家人
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-yellow" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h2>

          {/* Intro text */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            這裡的每一隻貓咪與狗狗，都擁有一顆溫柔而渴望歸屬的心。牠們可能經歷過流浪、孤單，但仍對世界抱持著溫馨的信任。給牠們一個機會，用陪伴完整您的生活。
          </motion.p>

          {/* Fast counters state info display */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 max-w-xl mx-auto gap-4 bg-white/80 p-5 rounded-3xl shadow-sm border border-orange-100/70 backdrop-blur-xs"
          >
            <div className="text-center">
              <span className="block text-2xl md:text-3xl font-extrabold text-brand-coral">1,248+</span>
              <span className="text-[11px] text-gray-500 font-bold block mt-0.5">成功媒合毛孩</span>
            </div>
            <div className="text-center border-x border-orange-100">
              <span className="block text-2xl md:text-3xl font-extrabold text-brand-yellow">18 隻</span>
              <span className="text-[11px] text-gray-500 font-bold block mt-0.5">安置尋家幼雛</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl md:text-3xl font-extrabold text-green-700">150+ 人</span>
              <span className="text-[11px] text-gray-500 font-bold block mt-0.5">愛心志工隊</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 4. Filtration center + Search area */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-orange-100 shadow-xs">
          
          {/* Filters pills */}
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all', label: '🐱🐶 全部毛孩', color: 'bg-stone-100 text-stone-800' },
              { id: 'dog', label: '🐶 歡樂汪汪', color: 'bg-amber-100 text-amber-900 border-amber-200' },
              { id: 'cat', label: '🐱 溫柔喵喵', color: 'bg-orange-100 text-orange-900 border-orange-200' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilterType(btn.id as 'all' | 'dog' | 'cat')}
                className={`relative px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                  filterType === btn.id 
                    ? 'bg-brand-coral text-white shadow-md shadow-brand-coral/20 font-black' 
                    : 'bg-stone-50 hover:bg-stone-100 text-slate-600'
                }`}
                id={`filter-${btn.id}`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Search field */}
          <div className="relative flex-1 max-w-md w-full">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋名稱、品種、或「親人」、「安靜」等特色標籤..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-amber-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-coral/20 focus:border-brand-coral bg-[#fdfdfb] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 hover:text-slate-600 cursor-pointer"
              >
                清除
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 5. Core Pets List Section */}
      <main className="max-w-7xl mx-auto px-6 mb-24">
        
        <div className="flex items-center gap-2 mb-6">
          <Heart className="w-5 h-5 text-brand-coral fill-current animate-bounce" />
          <h3 className="text-xl font-extrabold text-slate-800 font-sans">
            探索待領養毛孩 ({filteredPets.length} 隻正在等家)
          </h3>
        </div>

        {/* Dynamic transition grid */}
        <AnimatePresence mode="popLayout">
          {filteredPets.length === 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-white border border-dashed border-orange-200 rounded-3xl p-8"
              id="empty-pets-view"
            >
              <Cat className="w-16 h-16 mx-auto stroke-1.5 text-brand-yellow/60 mb-4 animate-bounce" />
              <p className="text-lg font-bold text-slate-700">找不到相符的可愛寶貝</p>
              <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
                可能目前的篩選條件或關鍵字沒有相應的毛孩。您可以嘗試清除搜尋字詞，或查看其他種類唷！
              </p>
              <button
                onClick={() => {
                  setFilterType('all');
                  setSearchQuery('');
                }}
                className="mt-6 px-6 py-2.5 bg-brand-coral hover:bg-brand-coral-hover text-white rounded-full text-xs font-bold shadow-xs cursor-pointer"
              >
                重設篩選條件
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  onAdoptClick={(p) => setSelectedPetForForm(p)}
                  onDetailClick={(p) => setSelectedPetForDetail(p)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* 6. Static / Interactive Guide Step Section */}
      <section id="how-it-works-sec" className="bg-orange-50/40 border-y border-orange-100/50 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-black text-slate-800 mb-2 font-sans flex items-center justify-center gap-1.5">
              <BookOpen className="w-6 h-6 text-brand-coral" />
              領養毛孩三部曲
            </h3>
            <p className="text-xs text-gray-500 font-bold">為了確保長遠的幸福，我們的相遇非常嚴謹且溫暖</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Guide Steps */}
            {[
              {
                step: '01',
                title: '線上鎖定鍾意寶貝',
                desc: '在本頁面瀏覽有緣的貓貓狗狗，仔細閱讀他們的個性描述、健康狀態及美麗寫真，找到和您生活契合的完美伴侶。',
                bg: 'bg-amber-50 text-amber-700'
              },
              {
                step: '02',
                title: '提交線上認養申請',
                desc: '點擊「我想認養」按鈕填寫基礎問卷，讓我們認識您的目前生活步調、家庭環境與以往心得。',
                bg: 'bg-orange-50 text-orange-700'
              },
              {
                step: '03',
                title: '實體相處與配對會面',
                desc: '收容所人員在審核表單後，將會安排您至中心與寶貝實際相處、散步，確定彼此意願後即可正式完成簽約手續帶回家！',
                bg: 'bg-emerald-50 text-emerald-700'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl border border-orange-100/60 shadow-xs relative"
              >
                <span className={`absolute top-4 right-4 text-xs font-black px-2.5 py-1 rounded-full ${item.bg}`}>
                  STEP {item.step}
                </span>
                <h4 className="text-base font-extrabold text-slate-800 mb-3 mt-4 pr-12">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Golden adoption rules badge */}
          <div className="mt-12 p-5 bg-white border border-yellow-200 rounded-3xl flex items-start gap-4 shadow-2xs">
            <ShieldCheck className="w-8 h-8 text-brand-yellow shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-slate-800">重要領養聲明與責任約束</h4>
              <p className="text-xs text-gray-500 leading-relaxed mt-1">
                領養是一輩子的承諾。在將毛孩帶回家前，請再次評估家庭狀況、房東是否支持、家中有無過敏體質成員、以及是否有能力負擔定期體檢、飼料耗材與生病時的醫療費用。領養人必須年滿 18 歲，且同意签署領養合約及進行必要的預存晶片植入。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Bottom Guestbook / Inquiry Contact Form */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <div className="bg-white border border-orange-100 rounded-3xl p-6 md:p-8 shadow-xs relative overflow-hidden" id="general-guestbook">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-yellow/10 rounded-bl-full flex items-center justify-center">
            <Smile className="w-5 h-5 text-brand-yellow" />
          </div>

          <h3 className="text-xl font-extrabold text-slate-800 mb-2 font-sans">
            有任何疑惑嗎？與我們寫信聯絡 💌
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            不論是認養條件、志工團隊申請，或是本站合作，您都可以填寫下表直接留言給我們。
          </p>

          {contactSuccess ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-brand-safe-green border border-emerald-100 p-6 rounded-2xl text-center text-brand-green-text"
            >
              <p className="font-extrabold text-base">留言發送成功！我們已收到您的悄悄話 🎉</p>
              <p className="text-xs mt-1">志工將在 24 小時內回覆到您的聯絡管道。感謝您的寶貴來信！</p>
              <button 
                onClick={() => {
                  setContactSuccess(false);
                  setContactName('');
                  setContactMessage('');
                }}
                className="mt-4 px-4 py-1.5 bg-brand-green-text text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                再次留言
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">您的姓名 / 稱呼</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="例如: 林小姐"
                    className="w-full px-4 py-2 text-xs border border-amber-100 rounded-xl bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-brand-coral"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">電子信箱 / 電話</label>
                  <input
                    type="text"
                    placeholder="例如: example@mail.com"
                    className="w-full px-4 py-2 text-xs border border-amber-100 rounded-xl bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-brand-coral"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">想詢問的內容</label>
                <textarea
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="請在此輸入您想留言的疑問..."
                  rows={3}
                  className="w-full px-4 py-2 text-xs border border-amber-100 rounded-xl bg-slate-50/50 focus:outline-none focus:ring-1 focus:ring-brand-coral resize-none"
                />
              </div>
              <div className="text-right">
                <button
                  onClick={() => {
                    if (contactName.trim() && contactMessage.trim()) {
                      setContactSuccess(true);
                    }
                  }}
                  className="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  發送留言
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 8. Bottom / Footer with clear details */}
      <footer id="contact-us-sec" className="bg-[#1f1a17] text-[#ebe5e1] pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 pb-12 border-b border-stone-800">
            
            {/* Column 1: Slogan & Mission */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-brand-coral text-white rounded-xl flex items-center justify-center font-bold">
                  🐾
                </div>
                <h4 className="text-lg font-black text-white font-sans tracking-tight">萌寵尋家記</h4>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
                「萌寵尋家記」是為無家流浪犬貓搭設的專屬港灣，我們致力於將每一隻在街角哭泣的傷心毛孩，交託至細心負責任的永恆家庭手中。感謝有您的參與，生命因愛而翻轉。
              </p>
              <div className="flex gap-3 mt-6">
                <span className="w-8 h-8 rounded-full bg-stone-800 hover:bg-brand-coral transition-colors flex items-center justify-center cursor-pointer text-sm">🄵</span>
                <span className="w-8 h-8 rounded-full bg-stone-800 hover:bg-brand-coral transition-colors flex items-center justify-center cursor-pointer text-sm">🄸</span>
                <span className="w-8 h-8 rounded-full bg-stone-800 hover:bg-brand-coral transition-colors flex items-center justify-center cursor-pointer text-sm">🅈</span>
              </div>
            </div>

            {/* Column 2: Information and hours */}
            <div>
              <h5 className="text-xs font-black text-brand-yellow tracking-wider uppercase mb-4">
                營運據點 & 預約資訊
              </h5>
              <ul className="space-y-3.5 text-xs text-stone-300">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
                  <span>
                    總部：台北市中山區陽光毛孩路 101 號 2 樓<br />
                    (捷運暖陽站 3 號出口步行 5 分鐘)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-yellow shrink-0" />
                  <span>
                    開放探訪：週一至週日 10:00 - 18:00
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact logs */}
            <div>
              <h5 className="text-xs font-black text-brand-yellow tracking-wider uppercase mb-4">
                聯絡專線
              </h5>
              <ul className="space-y-3 text-xs text-stone-300">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-coral shrink-0" />
                  <span>(02) 2345-6789 (收容中心熱線)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-coral shrink-0" />
                  <span>adopt@happytails.org.tw</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-brand-coral shrink-0 fill-current" />
                  <span>志工招募：hr@happytails.org.tw</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Sub-footer metadata */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
            <p>© 2026 萌寵尋家記 ∙ 勸募字號：府社合字第 115009876 號</p>
            <p className="flex items-center gap-3">
              <span className="hover:text-stone-300 cursor-pointer">隱私保護政策</span>
              <span>∙</span>
              <span className="hover:text-stone-300 cursor-pointer">服務條款</span>
              <span>∙</span>
              <span className="hover:text-stone-300 cursor-pointer">非營利組織登記照案</span>
            </p>
          </div>

        </div>
      </footer>

      {/* 9. Render detailed zoom of selected pet */}
      {selectedPetForDetail && (
        <PetDetailModal
          pet={selectedPetForDetail}
          onClose={() => setSelectedPetForDetail(null)}
          onAdoptClick={(p) => {
            setSelectedPetForDetail(null); // transition nicely
            setSelectedPetForForm(p); // open adoption form modal
          }}
        />
      )}

      {/* 10. Render specific adoption application form */}
      {selectedPetForForm && (
        <AdoptionFormModal
          pet={selectedPetForForm}
          onClose={() => setSelectedPetForForm(null)}
          onSubmit={handleNewAdoptionSubmit}
        />
      )}

    </div>
  );
}
