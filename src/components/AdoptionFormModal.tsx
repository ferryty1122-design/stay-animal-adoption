import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Smile, Send, CheckCircle2, Home, Sparkles, User, Mail, Phone, Award } from 'lucide-react';
import { Pet, AdoptionApplication } from '../types';

interface AdoptionFormModalProps {
  pet: Pet | null;
  onClose: () => void;
  onSubmit: (app: AdoptionApplication) => void;
}

export default function AdoptionFormModal({ pet, onClose, onSubmit }: AdoptionFormModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [housing, setHousing] = useState('與家人同住');
  const [experience, setExperience] = useState('無，我是溫柔的新手');
  const [reason, setReason] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!pet) return null;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = '請填寫您的真實姓名';
    if (!phone.trim()) {
      newErrors.phone = '請填寫聯絡聯絡電話';
    } else if (!/^09\d{8}$/.test(phone.trim()) && phone.trim().length < 9) {
      newErrors.phone = '請填寫正確的電話號碼';
    }
    if (!email.trim()) {
      newErrors.email = '請填寫電子信箱';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = '請輸入正確的信箱格式';
    }
    if (!reason.trim() || reason.trim().length < 10) {
      newErrors.reason = '請輸入至少 10 個字的認養申請心願，讓我們更認識您！';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate real database saving timeout
    setTimeout(() => {
      const application: AdoptionApplication = {
        petId: pet.id,
        petName: pet.name,
        name,
        phone,
        email,
        housing,
        experience,
        reason,
      };
      
      onSubmit(application);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isSuccess ? undefined : onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#fdfbf7] w-full max-w-lg rounded-3xl shadow-2xl z-10 border border-orange-100 overflow-hidden"
        >
          {/* Top colored accent bar */}
          <div className="h-2 bg-gradient-to-r from-brand-coral via-brand-yellow to-brand-green-text" />

          {/* Close trigger */}
          {!isSuccess && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Success screen card */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 text-center flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>

              <h3 className="text-2xl font-black text-slate-800 mb-2 font-sans">
                愛心認養申請送出成功！
              </h3>
              
              <div className="bg-[#eaf6ed] p-4 rounded-2xl mb-6 max-w-xs text-brand-green-text font-medium text-sm text-left border border-emerald-100">
                🐾 我們已收到您對 <span className="font-extrabold">{pet.name.split(' (')[0]}</span> 的領養心願！收容小組將會在 3 個工作天內，透過電話或電子信箱與您安排實體會面相處。
              </div>

              <div className="text-xs text-slate-500 mb-6 leading-relaxed">
                您的聯絡資料已暫存在此瀏覽器的「我的認養清單」中，快開啟看看吧！
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 bg-brand-coral hover:bg-brand-coral-hover text-white rounded-2xl font-bold cursor-pointer transition-colors"
                id="success-close"
              >
                太棒了，回認養大廳
              </button>
            </motion.div>
          ) : (
            /* Forms body */
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              {/* Header inside form */}
              <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-orange-100">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-xs border bg-slate-100">
                  <img referrerPolicy="no-referrer" src={pet.images[0]} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-800">
                    認養申請表單
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    正在申請認養：<span className="text-brand-coral font-bold">{pet.name}</span>
                  </p>
                </div>
              </div>

              {/* Input field blocks */}
              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-brand-coral" />
                    申請人真實姓名 *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="請輸入您的真實姓名"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-red-300 focus:ring-red-100'
                        : 'border-amber-100 focus:ring-brand-coral/20 focus:border-brand-coral'
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-semibold">⚠️ {errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-brand-yellow" />
                    聯絡電話 *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="例如: 0912345678"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? 'border-red-300 focus:ring-red-100'
                        : 'border-amber-100 focus:ring-brand-coral/20 focus:border-brand-coral'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 font-semibold">⚠️ {errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-blue-500" />
                    電子信箱 *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-300 focus:ring-red-100'
                        : 'border-amber-100 focus:ring-brand-coral/20 focus:border-brand-coral'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">⚠️ {errors.email}</p>}
                </div>

                {/* Housing conditions */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <Home className="w-3.5 h-3.5 text-indigo-500" />
                    目前居住環境
                  </label>
                  <select
                    value={housing}
                    onChange={(e) => setHousing(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-100 bg-white focus:outline-none focus:ring-2 focus:ring-brand-coral/20 focus:border-brand-coral cursor-pointer"
                  >
                    <option value="自有住宅 (透天或公寓)">自有住宅 (透天或公寓)</option>
                    <option value="租屋 (已取得房東同意)">租屋 (已取得房東同意)</option>
                    <option value="與家人同住 (家人均同意支持養寵物)">與家人同住 (家人均同意支持養寵物)</option>
                    <option value="寄宿宿舍/其他">寄宿宿舍/其他(請在動機內詳細說明)</option>
                  </select>
                </div>

                {/* Pet raising experience */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-green-500" />
                    飼養寵物經驗
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      '無，我是溫柔的新手',
                      '曾經養過，有基本經驗',
                      '家裡目前仍有養其他寵物',
                      '我是專業中途貓狗照護者'
                    ].map((exp) => (
                      <button
                        key={exp}
                        type="button"
                        onClick={() => setExperience(exp)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          experience === exp
                            ? 'bg-[#eaf6ed] border-green-300 text-green-800 font-bold'
                            : 'bg-white border-amber-100 text-slate-600 hover:border-amber-200'
                        }`}
                      >
                        {exp}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Motivation textarea */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1">
                    <Smile className="w-3.5 h-3.5 text-orange-500" />
                    認養動機與自我介紹 (重要，至少 10 個字) *
                  </label>
                  <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder={`請告訴我們為什麼想領養 ${pet.name.split(' (')[0]}？預期未來如何照顧他/她？是否有同住家人的全力支持？`}
                    rows={4}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-sm resize-none ${
                      errors.reason
                        ? 'border-red-300 focus:ring-red-100'
                        : 'border-amber-100 focus:ring-brand-coral/20 focus:border-brand-coral'
                    }`}
                  />
                  {errors.reason && <p className="text-red-500 text-xs mt-1 font-semibold">⚠️ {errors.reason}</p>}
                </div>
              </div>

              {/* Footer action bar inside form layout */}
              <div className="flex gap-3 pt-6 border-t border-orange-100 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl text-sm font-bold transition-all cursor-pointer"
                  disabled={isSubmitting}
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-coral hover:bg-brand-coral-hover text-white rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-brand-coral/20"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="inline-block animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4 mr-1" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  確認送出
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
