/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DASHBOARD_STATS } from '../constants';
import { SectionHeader, ProgressRing } from '../components/UI';
import { UserCheck, Star, ThumbsUp, DollarSign, ListChecks } from 'lucide-react';
import { motion } from 'motion/react';

const ConsultantEvaluation = () => {
  const categories = [
    { name: 'إدارة الجودة', score: 86, color: '#00453c' },
    { name: 'التشييد', score: 88, color: '#005d5d' },
    { name: 'التخطيط', score: 60, color: '#707976' },
    { name: 'الصحة والسلامة', score: 80, color: '#2a6c15' },
    { name: 'إدارة العقود', score: 60, color: '#d97706' },
  ];

  return (
    <div className="space-y-8">
      {/* Top Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 bg-brand-dark rounded-3xl p-8 text-white flex flex-col items-center justify-center text-center shadow-xl shadow-brand-dark/20 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
           <Star size={40} className="text-yellow-400 mb-6 fill-yellow-400" />
           <p className="text-xs text-white/60 font-bold uppercase tracking-widest">التقييم الإجمالي</p>
           <h3 className="text-5xl font-black mt-2">{DASHBOARD_STATS.consultant.overall}%</h3>
           <div className="mt-6 px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold">جيد جداً</div>
        </div>

        <div className="md:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 flex items-center">
           <div className="grid grid-cols-3 gap-8 w-full divide-x divide-x-reverse divide-gray-100">
              <div className="text-center">
                 <div className="w-20 h-20 mx-auto mb-4">
                    <ProgressRing percentage={DASHBOARD_STATS.consultant.detailedItems} size={80} stroke={8} color="#1d5d53" />
                 </div>
                 <p className="text-xs font-bold text-gray-500">تقييم البنود التفصيلية</p>
              </div>
              <div className="text-center">
                 <div className="w-20 h-20 mx-auto mb-4">
                    <ProgressRing percentage={DASHBOARD_STATS.consultant.financial} size={80} stroke={8} color="#2a6c15" />
                 </div>
                 <p className="text-xs font-bold text-gray-500">الإنجاز المالي</p>
              </div>
              <div className="text-center">
                 <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-gray-50 rounded-full text-brand-dark">
                    <thumbsUp size={32} />
                 </div>
                 <p className="text-3xl font-black text-brand-dark arabic-number">92%</p>
                 <p className="text-xs font-bold text-gray-400">مؤشر الرضا العام</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category breakdown */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <SectionHeader title="تفصيل بنود التقييم" icon={<ListChecks size={20} />} />
          <div className="space-y-8 mt-10">
            {categories.map((cat, idx) => (
              <div key={idx} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-700">{cat.name}</span>
                  <span className="text-xs font-black text-brand-dark arabic-number">{cat.score}%</span>
                </div>
                <div className="h-2.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.score}%` }}
                    transition={{ delay: idx * 0.1, duration: 1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Consultants List */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-gray-100">
            <SectionHeader title="أداء الاستشاريين المشرفين" icon={<UserCheck size={20} />} />
          </div>
          <div className="flex-1 overflow-y-auto max-h-[450px]">
             {[
               { name: 'المتميزون', score: 68, active: true, projects: 12 },
               { name: 'دار الهندسة', score: 85, projects: 8 },
               { name: 'خطيب وعلمي', score: 72, projects: 5 },
               { name: 'زهير فايز', score: 78, projects: 9 },
               { name: 'المكتب الاستشاري السعودي', score: 65, projects: 4 },
               { name: 'كيو انترناشيونال', score: 81, projects: 7 },
             ].map((consultant, i) => (
               <div key={i} className="flex items-center justify-between p-6 border-b border-gray-50 hover:bg-gray-50 transition-all group">
                  <div className="flex items-center gap-4">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${consultant.active ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-400'}`}>
                        {consultant.name.charAt(0)}
                     </div>
                     <div>
                        <h5 className="text-sm font-bold text-gray-800">{consultant.name}</h5>
                        <p className="text-[10px] text-gray-400 font-medium">عدد المشاريع المشرف عليها: {consultant.projects}</p>
                     </div>
                  </div>
                  <div className="text-left">
                     <span className={`text-lg font-black arabic-number ${consultant.score >= 80 ? 'text-green-600' : consultant.score >= 70 ? 'text-brand-dark' : 'text-orange-500'}`}>
                        {consultant.score}%
                     </span>
                     <div className="w-16 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div className="h-full bg-brand-dark" style={{ width: `${consultant.score}%` }}></div>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultantEvaluation;
