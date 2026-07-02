/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SectionHeader } from '../components/UI';
import { 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  AlertCircle, 
  TrendingUp, 
  Users,
  HardHat,
  Database
} from 'lucide-react';
import { motion } from 'motion/react';

const ProjectCard = () => {
  return (
    <div className="space-y-8">
      {/* Search & Selector */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
        <h2 className="text-xl font-black text-brand-dark">مشروع أعمال درء أخطار السيول وتأهیل الوديان</h2>
        <div className="flex gap-4">
          <span className="px-4 py-2 bg-red-100 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2">
            <AlertCircle size={16} />
            حالة حرجة
          </span>
          <button className="px-6 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">تغيير المشروع</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <SectionHeader title="النسبة الفعلية" icon={<TrendingUp size={16} />} />
               <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-brand-dark arabic-number">44%</span>
                  <span className="text-red-500 text-xs font-bold">(-20%)</span>
               </div>
               <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-dark" style={{ width: '44%' }}></div>
               </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <SectionHeader title="النسبة المخططة" icon={<Calendar size={16} />} />
               <h4 className="text-3xl font-black text-gray-400 arabic-number">64%</h4>
               <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400" style={{ width: '64%' }}></div>
               </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <SectionHeader title="التكلفة الكلية" icon={<Database size={16} />} />
               <h4 className="text-3xl font-black text-gray-800 arabic-number">21M</h4>
               <p className="text-[10px] text-gray-400 font-bold mt-1">ريال سعودي</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
               <SectionHeader title="المتبقي" icon={<Database size={16} />} />
               <h4 className="text-3xl font-black text-brand-medium arabic-number">16M</h4>
               <p className="text-[10px] text-gray-400 font-bold mt-1">ريال سعودي</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <SectionHeader title="المعوقات والحلول" subtitle="3 معوقات نشطة حالياً" icon={<AlertCircle size={20} />} />
            <div className="space-y-4">
              {[
                { issue: 'وجود تعارضات مع خطوط المياه الرئيسية', impact: 'عالي', solution: 'التنسيق مع شركة المياه الوطنية لنقل الخدمات' },
                { issue: 'تسريبات مياه جوفية بالمنطقة', impact: 'متوسط', solution: 'تأمين مضخات سحب مياه إضافية' },
                { issue: 'تأخر توريد المواد الخام للموقع', impact: 'متوسط', solution: 'خطاب استعجال للمورد وتوفير بدلاء' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group hover:bg-brand-bg transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-12 rounded-full ${item.impact === 'عالي' ? 'bg-red-500' : 'bg-orange-400'}`}></div>
                    <div>
                      <h5 className="text-sm font-bold text-gray-800">{item.issue}</h5>
                      <p className="text-xs text-brand-dark font-medium mt-1">الحل: {item.solution}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-bold ${item.impact === 'عالي' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                    أثر {item.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <SectionHeader title="التواريخ الرئيسية" icon={<Calendar size={20} />} />
            <div className="space-y-6 relative">
              <div className="absolute right-3 top-2 bottom-2 w-px bg-gray-100"></div>
              <div className="flex items-center gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-brand-dark flex items-center justify-center text-white z-10 border-4 border-white">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">تسليم الموقع</p>
                  <p className="text-sm font-bold text-gray-800">24 يوليو 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-brand-medium flex items-center justify-center text-white z-10 border-4 border-white">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">الانتهاء المخطط</p>
                  <p className="text-sm font-bold text-gray-800">15 يونيو 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4 relative">
                <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center text-white z-10 border-4 border-white">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">الانتهاء المتوقع</p>
                  <p className="text-sm font-bold text-orange-600">27 أغسطس 2025</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-dark rounded-3xl p-8 text-white relative overflow-hidden group">
             <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
             <SectionHeader title="بيانات المشروع" subtitle="أمانة المدينة المنورة" icon={<HardHat size={20} className="text-brand-emerald" />} />
             <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                   <span className="text-[10px] text-white/60 font-bold">المقاول</span>
                   <span className="text-sm font-bold text-brand-emerald">شركة راسيات العربية</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                   <span className="text-[10px] text-white/60 font-bold">الاستشاري</span>
                   <span className="text-sm font-bold">المتميزون</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                   <span className="text-[10px] text-white/60 font-bold">الإدارة</span>
                   <span className="text-sm font-bold">الإدارة العامة للتأهيل البيئي</span>
                </div>
                <div className="flex justify-between items-center py-2">
                   <span className="text-[10px] text-white/60 font-bold">الموقع</span>
                   <span className="text-sm font-bold flex items-center gap-1">
                      <MapPin size={14} />
                      حي سيد الشهداء
                   </span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
