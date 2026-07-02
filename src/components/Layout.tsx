/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  UserCheck, 
  ShieldCheck, 
  Gavel, 
  LogOut 
} from 'lucide-react';
import { motion } from 'motion/react';

const Sidebar = () => {
  const menuItems = [
    { title: 'الملخص التنفيذي', path: '/', icon: LayoutDashboard },
    { title: 'تفاصيل حالة المشاريع', path: '/status', icon: BarChart3 },
    { title: 'بطاقة المشروع', path: '/card', icon: FileText },
    { title: 'تقييم الاستشاري', path: '/evaluation', icon: UserCheck },
    { title: 'الحوكمة والمنهجية', path: '/governance', icon: ShieldCheck },
    { title: 'مركز القرار التنفيذي', path: '/decision', icon: Gavel },
  ];

  return (
    <aside className="w-[220px] bg-brand-dark text-white h-screen sticky top-0 flex flex-col shadow-lg z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shadow-inner">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0ughRDPBf17v2F8E1dIszN_J9A7iS-vV1d8Z7S2_n4v6i4M1vX_Z6X6k6q6p6u6o6y6q6h6C6C6S6X6U64606g6y6m6g6N6q6C6N646U676w696C6G6D6z6D6Z6J6W6F6f6z6i6r666P6C6S6X6T6X6_16Q6C6Z6p6R6J6I6F6c6G6L6l6G6v6N606P676y6u6a6s6_146h6M6g636W6r6D6w6D656V6D6M3456LR6p6l6E6d6a6l6f6A6D666M6F6Q6S6P6k6k6N6I696y606l6A676d6a6B6M6R6L6r606Z6n6A6W6I6h6v6O936e6n6B8S26IvL_1wdv-abSM8p_1rC4LPvrjQ06QqUSbN55WA_1Skx9xzlO_1ur2-_1AeL0rqxBFRuU" 
            alt="Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h1 className="font-bold text-xs leading-none">أمانة منطقة</h1>
          <p className="text-[11px] opacity-80 mt-1">المدينة المنورة</p>
        </div>
      </div>

      <nav className="flex-1 px-3 mt-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-[13px] ${
                isActive 
                  ? 'bg-brand-medium font-bold' 
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon size={16} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 bg-black/10 text-center">
        <p className="text-[10px] opacity-50 uppercase tracking-widest leading-relaxed">تاريخ التحديث<br/>٢٩ أبريل ٢٠٢٤</p>
      </div>
    </aside>
  );
};

const Header = () => {
  const location = useLocation();
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'الملخص التنفيذي';
      case '/status': return 'تفاصيل حالة المشاريع';
      case '/card': return 'بطاقة المشروع';
      case '/evaluation': return 'تقييم الاستشاري';
      case '/governance': return 'الحوكمة والمنهجية';
      case '/decision': return 'مركز القرار التنفيذي';
      default: return 'لوحة القيادة';
    }
  };

  return (
    <header className="bg-white px-6 h-[64px] flex items-center justify-between shadow-utility border-b border-gray-100 rounded-xl mx-4 mt-4">
      <div className="flex flex-col">
        <h2 className="text-[16px] font-bold text-[#1a2e2a] leading-tight">{getPageTitle()}</h2>
        <p className="text-[11px] text-gray-400 mt-0.5">الإصدار ٢.٤ | بيانات حية</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group hidden lg:block">
          <input 
            type="text" 
            placeholder="بحث..." 
            className="w-64 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-brand-dark pr-8"
          />
          <BarChart3 size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="flex items-center gap-2 pr-4 border-r border-gray-100">
           <div className="w-8 h-8 rounded-lg bg-brand-dark flex items-center justify-center text-white text-[10px] font-bold">أ.م</div>
           <div className="hidden sm:block">
              <p className="text-[11px] font-bold text-gray-800 leading-none">صاحب السعادة</p>
              <p className="text-[10px] text-gray-400 mt-1">الأمين</p>
           </div>
        </div>
      </div>
    </header>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-brand-bg font-sans selection:bg-brand-dark selection:text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
