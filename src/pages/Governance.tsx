/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SectionHeader } from '../components/UI';
import { 
  ShieldCheck, 
  Workflow, 
  Layers, 
  FileCheck, 
  Users, 
  FileSearch,
  MessageSquare,
  AlertOctagon,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

const Governance = () => {
  const modelItems = [
    { title: 'محفظة', icon: <Layers />, desc: 'إدارة المحافظ الاستراتيجية' },
    { title: 'برامج', icon: <Workflow />, desc: 'حوكمة البرامج والمبادرات' },
    { title: 'مشاريع', icon: <ShieldCheck />, desc: 'منهجية إدارة المشاريع' },
    { title: 'عقود', icon: <FileCheck />, desc: 'حوكمة العقود والمشتريات' },
    { title: 'مخاطر', icon: <AlertOctagon />, desc: 'إدارة المخاطر المؤسسية' },
    { title: 'جودة', icon: <FileSearch />, desc: 'ضبط وتأكيد الجودة' },
  ];

  const steps = [
    { title: 'جمع البيانات', desc: 'تحصيل البيانات الفنية والمالية', color: 'bg-brand-dark' },
    { title: 'التحقق', desc: 'مراجعة دقة التقارير الميدانية', color: 'bg-brand-medium' },
    { title: 'تحليل الانحرافات', desc: 'تحديد الفجوات بين المخطط والفعلي', color: 'bg-brand-light' },
    { title: 'تصعيد المخاطر', desc: 'رفع التقارير الحرجة للإدارة العليا', color: 'bg-orange-500' },
    { title: 'قرار تنفيذي', desc: 'اتخاذ الإجراءات التصحيحية', color: 'bg-red-500' },
    { title: 'متابعة الإغلاق', desc: 'التأكد من تنفيذ القرارات', color: 'bg-green-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Governance Model */}
        <div className="lg:col-span-12 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-brand-dark to-brand-light"></div>
          <SectionHeader title="نموذج الحوكمة المؤسسية" subtitle="نموذج حوكمة المشاريع وهيكل اتخاذ القرار (PMI & P3O)" icon={<ShieldCheck size={20} />} />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-10">
            {modelItems.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center group hover:bg-brand-dark hover:border-brand-dark transition-all duration-300 shadow-sm"
              >
                <div className="text-brand-dark mb-4 group-hover:text-white transition-colors">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-sm font-bold text-gray-800 group-hover:text-white transition-colors">{item.title}</h4>
                <p className="text-[10px] text-gray-400 mt-2 group-hover:text-white/60 transition-colors leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decision Flow */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 flex flex-col">
          <SectionHeader title="مخطط تدفق القرار" icon={<Workflow size={20} />} />
          <div className="flex-1 space-y-6 relative mt-6">
            <div className="absolute right-6 top-4 bottom-4 w-1 bg-gray-50"></div>
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-6 group relative z-10"
              >
                <div className={`w-12 h-12 rounded-full border-4 border-white shadow-md flex items-center justify-center text-white ${step.color} transition-transform group-hover:scale-110`}>
                  <span className="text-[10px] font-bold">{idx + 1}</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl flex-1 border border-gray-100 group-hover:bg-white group-hover:shadow-lg transition-all">
                  <h5 className="text-sm font-bold text-gray-800">{step.title}</h5>
                  <p className="text-[10px] text-gray-400 mt-1">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Methodology Diagram Placeholder */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 flex flex-col min-h-[500px] relative overflow-hidden group">
          <SectionHeader title="الهيكل التنظيمي للحوكمة" subtitle="توزيع المسؤوليات والارتباط التنظيمي" icon={<Users size={20} />} />
          <div className="flex-1 rounded-2xl overflow-hidden relative border border-gray-50">
             <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                alt="Diagram" 
                className="w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center p-12 bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-2xl max-w-sm pointer-events-auto">
                   <div className="w-16 h-16 bg-brand-dark/10 rounded-2xl mx-auto flex items-center justify-center text-brand-dark mb-6">
                      <Workflow size={32} />
                   </div>
                   <h4 className="text-lg font-black text-gray-800">مخطط التنظيم والارتباط</h4>
                   <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                      يتم تحديث المخطط دورياً ليعكس التغييرات في هيكل مكتب إدارة المشاريع. انقر لتحميل النسخة المعتمدة الأخيرة (PDF).
                   </p>
                   <button className="mt-8 px-8 py-3 bg-brand-dark text-white rounded-xl text-xs font-bold shadow-lg shadow-brand-dark/20 hover:opacity-90 transition-opacity">
                      تحميل الهيكل التنظيمي
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-800 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
               <MessageSquare size={24} className="text-brand-emerald" />
            </div>
            <div>
               <h4 className="text-md font-bold">دروس مستفادة</h4>
               <p className="text-xs text-white/50">النظام يطبق التحسين المستمر بناءً على التجارب السابقة</p>
            </div>
         </div>
         <button className="px-8 py-3 bg-brand-emerald text-brand-dark font-black rounded-xl text-xs hover:bg-white transition-all shadow-lg active:scale-95">
            عرض الأرشيف المعرفي
         </button>
      </div>
    </div>
  );
};

export default Governance;
