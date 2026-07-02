/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SectionHeader } from '../components/UI';
import { 
  Gavel, 
  AlertTriangle, 
  Zap, 
  Bell, 
  ArrowLeft, 
  FileWarning, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { DASHBOARD_STATS } from '../constants';

const DecisionCenter = () => {
  const alerts = [
    { title: 'تحليل أسباب التأخر', desc: 'طلب تقارير تفصيلية لـ 41 مشروع متأخر لتحديد الجذور.', type: 'critical', action: 'إصدار توجيه' },
    { title: 'أولوية المشاريع المتعثرة', desc: 'تشكيل لجنة عاجلة للبت في الـ 5 مشاريع المتعثرة.', type: 'critical', action: 'جدولة اجتماع' },
    { title: 'مراجعة المخاطر العالية', desc: 'تقييم 39 خطر مرتفع واعتماد خطط التخفيف صمن الـ 192.', type: 'warning', action: 'مراجعة السجل' },
    { title: 'تحسين فجوة الإنجاز', desc: 'توجيه المقاولين بزيادة الموارد لتقليص فجوة 3.4%.', type: 'warning', action: 'إصدار تعميم' },
    { title: 'كفاءة المستخلصات', desc: 'تسريع دورة اعتماد 35 مستخلص معلق لتحسين التدفق المالي.', type: 'info', action: 'متابعة الاعتمادات' },
    { title: 'ربط التقييم بالحالة', desc: 'تفعيل نظام الخصومات للاستشاريين ذوي التقييم الأقل من 80%.', type: 'info', action: 'تفعيل النظام' },
  ];

  return (
    <div className="space-y-8">
      {/* Risk Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border-r-8 border-red-500 border-y border-l border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 p-2 bg-red-50 text-red-500 rounded-xl">
            <AlertTriangle size={24} />
          </div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">مشاريع متعثرة</p>
          <h3 className="text-5xl font-black text-red-600 arabic-number">{DASHBOARD_STATS.projectStates.failed}</h3>
          <p className="text-[10px] text-gray-400 mt-4 leading-relaxed">تحتاج لقرار إيقاف أو سحب عمل فوري لضمان المصلحة العامة.</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border-r-8 border-orange-500 border-y border-l border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 p-2 bg-orange-50 text-orange-500 rounded-xl">
            <FileWarning size={24} />
          </div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">تأخر جسيم</p>
          <h3 className="text-5xl font-black text-orange-600 arabic-number">12</h3>
          <p className="text-[10px] text-gray-400 mt-4 leading-relaxed">مشاريع تتجاوز نسبة الانحراف فيها 20% عن الجدولة المخططة.</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-8 rounded-3xl border-r-8 border-brand-dark border-y border-l border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-4 left-4 p-2 bg-brand-bg text-brand-dark rounded-xl">
            <ShieldAlert size={24} />
          </div>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">مخاطر حرجة</p>
          <h3 className="text-5xl font-black text-gray-800 arabic-number">{DASHBOARD_STATS.risks.high}</h3>
          <p className="text-[10px] text-gray-400 mt-4 leading-relaxed">مخاطر فنية أو بيئية مسجلة تتطلب تدخلاً من صاحب الصلاحية.</p>
        </motion.div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        <SectionHeader title="تنبيهات تنفيذية بمتطلبات العمل" subtitle="الإجراءات المطلوبة بناءً على تحليل البيانات الأخير" icon={<Bell size={20} />} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {alerts.map((alert, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-6 rounded-2xl border flex flex-col justify-between group transition-all duration-300 hover:shadow-xl ${
                alert.type === 'critical' ? 'bg-red-50/30 border-red-100 hover:bg-white hover:border-red-500' :
                alert.type === 'warning' ? 'bg-orange-50/30 border-orange-100 hover:bg-white hover:border-orange-500' :
                'bg-gray-50/30 border-gray-100 hover:bg-white hover:border-brand-dark'
              }`}
            >
              <div>
                <h4 className={`text-sm font-bold mb-2 transition-colors ${
                  alert.type === 'critical' ? 'text-red-700' :
                  alert.type === 'warning' ? 'text-orange-700' : 'text-gray-800'
                }`}>{alert.title}</h4>
                <p className="text-[10px] text-gray-500 leading-relaxed">{alert.desc}</p>
              </div>
              
              <button className={`mt-6 w-full py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-2 ${
                alert.type === 'critical' ? 'bg-red-600 text-white shadow-lg shadow-red-200 group-hover:scale-105' :
                alert.type === 'warning' ? 'bg-orange-600 text-white shadow-lg shadow-orange-200 group-hover:scale-105' : 
                'bg-brand-dark text-white shadow-lg shadow-brand-dark/20 group-hover:scale-105'
              }`}>
                 <span>{alert.action}</span>
                 <Zap size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decision Support Area */}
      <div className="bg-brand-dark rounded-3xl p-8 text-white flex flex-col md:flex-row gap-8 items-center">
         <div className="flex-1">
            <h3 className="text-xl font-black mb-4">نظام دعم القرار الذكي</h3>
            <p className="text-xs text-white/70 leading-relaxed">
               يقوم النظام بتحليل كافة المؤشرات الميدانية والمالية وتقديم توصيات آلية لصاحب القرار. التوصيات الحالية مبنية على تحليل أداء شهر أبريل.
            </p>
         </div>
         <div className="flex gap-4">
            <button className="px-8 py-4 bg-white/10 rounded-2xl text-xs font-bold hover:bg-white/20 transition-all border border-white/20">طلب تقرير معمق</button>
            <button className="px-8 py-4 bg-brand-emerald text-brand-dark rounded-2xl text-xs font-black shadow-xl shadow-black/20 hover:scale-105 transition-all">مراجعة المحاكي</button>
         </div>
      </div>
    </div>
  );
};

export default DecisionCenter;
