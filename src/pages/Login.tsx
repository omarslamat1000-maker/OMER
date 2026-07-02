/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, User, Send } from 'lucide-react';

export const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1549605659-32d82da3a059?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/95 rounded-3xl shadow-2xl p-8 relative z-10 backdrop-blur-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-white rounded-2xl shadow-lg p-2 mb-6 border border-gray-100">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0ughRDPBf17v2F8E1dIszN_J9A7iS-vV1d8Z7S2_n4v6i4M1vX_Z6X6k6q6p6u6o6y6q6h6C6C6S6X6U64606g6y6m6g6N6q6C6N646U676w696C6G6D6z6D6Z6J6W6F6f6z6i6r666P6C6S6X6T6X6_16Q6C6Z6p6R6J6I6F6c6G6L6l6G6v6N606P676y6u6a6s6_146h6M6g636W6r6D6w6D656V6D6M3456LR6p6l6E6d6a6l6f6A6D666M6F6Q6S6P6k6k6N6I696y606l6A676d6a6B6M6R6L6r606Z6n6A6W6I6h6v6O936e6n6B8S26IvL_1wdv-abSM8p_1rC4LPvrjQ06QqUSbN55WA_1Skx9xzlO_1ur2-_1AeL0rqxBFRuU" 
              alt="شعار الأمانة" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">نظام لوحات المتابعة التنفيذية</h1>
          <p className="text-gray-500 text-sm text-center mt-2">مكتب إدارة المشاريع والبرامج - أمانة المدينة المنورة</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-600 mr-2">اسم المستخدم</label>
            <div className="relative">
              <input 
                type="text" 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-dark transition-all pr-12 focus:bg-white"
                placeholder="أدخل اسم المستخدم"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={18} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-600 mr-2">كلمة المرور</label>
            <div className="relative">
              <input 
                type="password" 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-dark transition-all pr-12 focus:bg-white"
                placeholder="••••••••"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock size={18} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-brand-dark focus:ring-brand-dark" />
              تذكرني على هذا الجهاز
            </label>
            <a href="#" className="text-xs text-brand-dark font-bold hover:underline">نسيت كلمة المرور؟</a>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-brand-dark hover:bg-brand-medium text-white font-bold py-4 rounded-2xl shadow-lg shadow-brand-dark/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <span>دخول النظام</span>
                <Send size={18} className="group-hover:-translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-[10px] text-gray-400 mt-12 pb-2">
          جميع الحقوق محفوظة © أمانة منطقة المدينة المنورة ٢٠٢٤
        </p>
      </motion.div>
    </div>
  );
};
