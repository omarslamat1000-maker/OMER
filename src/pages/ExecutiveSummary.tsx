/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  DASHBOARD_STATS, 
  STATUS_COLORS, 
  STATUS_LABELS 
} from '../constants';
import { KpiCard, ProgressRing, ProgressBar, SectionHeader } from '../components/UI';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  FileText, 
  DollarSign, 
  BarChart2, 
  Target,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

const ExecutiveSummary = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Filters Summary (Clean Utility Style) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 bg-white p-3 rounded-xl shadow-utility border border-gray-100">
        <div className="border border-gray-200 px-3 py-1.5 rounded-lg bg-[#fafafa] text-[#666] text-[11px] font-bold">نوع العقد: الكل</div>
        <div className="border border-gray-200 px-3 py-1.5 rounded-lg bg-[#fafafa] text-[#666] text-[11px] font-bold">الوكالة: جميع الوكالات</div>
        <div className="border border-gray-200 px-3 py-1.5 rounded-lg bg-[#fafafa] text-[#666] text-[11px] font-bold">المقاول: جميع المقاولين</div>
        <div className="border border-gray-200 px-3 py-1.5 rounded-lg bg-[#fafafa] text-[#666] text-[11px] font-bold">الحالة: نشط</div>
        <div className="border border-gray-200 px-3 py-1.5 rounded-lg bg-[#fafafa] text-[#666] text-[11px] font-bold">نطاق التكلفة: الكل</div>
        <div className="flex items-center justify-center">
          <button className="text-brand-dark hover:bg-brand-dark/5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-brand-dark/20 w-full">تعديل الفلاتر</button>
        </div>
      </div>

      {/* Row 1: Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <KpiCard 
          title="SPI" 
          value={DASHBOARD_STATS.spi} 
          trend={{ value: 5, isUp: true }} 
          icon={<Target size={18} />} 
          color="brand-medium"
        />
        <KpiCard title="الإنجاز المخطط" value={`${DASHBOARD_STATS.plannedProgress}%`} icon={<BarChart2 size={18} />} />
        <KpiCard title="الإنجاز الفعلي" value={`${DASHBOARD_STATS.actualProgress}%`} icon={<TrendingUp size={18} />} />
        <KpiCard title="عدد العقود" value={DASHBOARD_STATS.contractsCount} icon={<FileText size={18} />} />
        <KpiCard title="المفوتر" value={DASHBOARD_STATS.billedValue} unit="مليون ر.س" icon={<DollarSign size={18} />} />
        <KpiCard title="المنجز" value={DASHBOARD_STATS.completedValue} unit="مليون ر.س" icon={<CheckCircle2 size={18} />} />
        <KpiCard title="قيمة العقود" value={DASHBOARD_STATS.contractsValue} unit="مليون ر.س" icon={<DollarSign size={18} />} color="brand-dark" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Costs Board */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <SectionHeader title="لوحة التكاليف (المستخلصات)" icon={<DollarSign size={20} />} />
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100 text-center">
              <span className="text-xs text-red-500 font-bold block mb-1">المقدمة</span>
              <span className="text-2xl font-black text-red-800 arabic-number">{DASHBOARD_STATS.invoices.total}</span>
            </div>
            <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 text-center">
              <span className="text-xs text-orange-500 font-bold block mb-1">تحت المراجعة</span>
              <span className="text-2xl font-black text-orange-800 arabic-number">{DASHBOARD_STATS.invoices.underReview}</span>
            </div>
            <div className="p-6 rounded-2xl bg-brand-bg border border-brand-medium/10 text-center">
              <span className="text-xs text-brand-medium font-bold block mb-1">المعتمدة</span>
              <span className="text-2xl font-black text-brand-dark arabic-number">{DASHBOARD_STATS.invoices.approved}</span>
            </div>
          </div>
          
          <div className="h-64 flex items-end gap-3 px-2">
            {[45, 60, 30, 85, 50, 75, 40, 95, 65, 80, 55, 90].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.8 }}
                className="flex-1 bg-brand-medium/20 rounded-t-lg relative group"
              >
                <div className="absolute inset-x-0 bottom-0 bg-brand-dark rounded-t-lg h-0 group-hover:h-full transition-all duration-300"></div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-bold text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  شهر {i+1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          <SectionHeader title="التخطيط والبرامج" subtitle="حالة المشاريع الحالية" icon={<Clock size={20} />} />
          <div className="space-y-6">
            <ProgressBar label="منتظم" count={58} percentage={58} color="bg-brand-light" />
            <ProgressBar label="متأخر" count={41} percentage={41} color="bg-orange-500" />
            <ProgressBar label="منجز" count={21} percentage={21} color="bg-brand-dark" />
            <ProgressBar label="متقدم" count={17} percentage={17} color="bg-blue-500" />
            <ProgressBar label="متعثر" count={5} percentage={10} color="bg-red-500" />
          </div>
          
          <div className="mt-12 bg-gray-50 rounded-2xl p-6 border border-gray-100">
             <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-600">المخاطر</span>
                <AlertTriangle size={16} className="text-orange-500" />
             </div>
             <div className="flex justify-between text-center gap-2">
                <div>
                   <span className="text-[10px] text-gray-400 block">مرتفع</span>
                   <span className="text-sm font-bold text-red-600">{DASHBOARD_STATS.risks.high}</span>
                </div>
                <div>
                   <span className="text-[10px] text-gray-400 block">متوسط</span>
                   <span className="text-sm font-bold text-orange-600">{DASHBOARD_STATS.risks.medium}</span>
                </div>
                <div>
                   <span className="text-[10px] text-gray-400 block">منخفض</span>
                   <span className="text-sm font-bold text-green-600">{DASHBOARD_STATS.risks.low}</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Strategic Initiatives Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
           <div>
              <p className="text-xs text-gray-500 font-medium">ساعات العمل الآمنة</p>
              <h4 className="text-2xl font-black text-brand-dark mt-1">{DASHBOARD_STATS.safeHours}M</h4>
           </div>
           <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <ShieldCheck size={32} />
           </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
           <div>
              <p className="text-xs text-gray-500 font-medium">الجودة (مغلقة)</p>
              <h4 className="text-2xl font-black text-brand-dark mt-1">{DASHBOARD_STATS.quality.closed}</h4>
           </div>
           <div className="w-20 h-20">
              <ProgressRing percentage={68} size={80} stroke={8} color="#1d5d53" />
           </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
           <div>
              <p className="text-xs text-gray-500 font-medium">تقييم الاستشاري</p>
              <h4 className="text-2xl font-black text-brand-dark mt-1">{DASHBOARD_STATS.consultant.evaluation}%</h4>
           </div>
           <div className="w-20 h-20">
              <ProgressRing percentage={68} size={80} stroke={8} color="#2a6c15" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveSummary;
