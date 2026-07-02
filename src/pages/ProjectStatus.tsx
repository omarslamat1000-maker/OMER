/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SectionHeader } from '../components/UI';
import { BarChart3, Filter, Search, ChevronDown, Download, Clock } from 'lucide-react';
import { STATUS_LABELS, STATUS_COLORS, ProjectStatus } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface Project {
  id: string;
  name: string;
  contractor: string;
  status: ProjectStatus;
  progress: number;
  value: string;
}

const PROJECTS: Project[] = [
  { id: '45080', name: 'أعمال درء أخطار السيول والتأهيل البيئي لوادي قناة', contractor: 'شركة المقاولات الوطنية', status: 'regular', progress: 44, value: '21M' },
  { id: '43132', name: 'تطوير طريق عمر بن الخطاب', contractor: 'مؤسسة البناء الحديث', status: 'delayed', progress: 55, value: '15M' },
  { id: '45061', name: 'تصريف مياه الأمطار بحي العاقول', contractor: 'شركة البنية التحتية', status: 'completed', progress: 100, value: '9M' },
  { id: '44070', name: 'سفلتة المنح والمخططات', contractor: 'مجموعة الطرق السريعة', status: 'ahead', progress: 75, value: '30M' },
  { id: '45054', name: 'تطوير حي العريض', contractor: 'شركة التطوير العمراني', status: 'failed', progress: 20, value: '12M' },
  { id: '45125', name: 'طريق الأمير نايف والمحاور المحيطة', contractor: 'مؤسسة المسار الأول', status: 'regular', progress: 60, value: '45M' },
  { id: '45076', name: 'إنشاء حديقة العاقول العامة', contractor: 'شركة المساحات الخضراء', status: 'ahead', progress: 85, value: '18M' },
  { id: '46001', name: 'صيانة الجسور والأنفاق', contractor: 'شركة الصيانة المتقدمة', status: 'stalled', progress: 10, value: '8M' },
];

const ProjectStatusDetails = () => {
  const [filter, setFilter] = useState<ProjectStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = PROJECTS.filter(p => 
    (filter === 'all' || p.status === filter) && 
    (p.name.includes(searchTerm) || p.id.includes(searchTerm))
  );

  return (
    <div className="space-y-6">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">المشاريع المتأخرة</p>
            <h4 className="text-xl font-black text-gray-800 arabic-number">41 مشروع</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
            <Filter size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">حالات التوقف</p>
            <h4 className="text-xl font-black text-gray-800 arabic-number">5 مشاريع</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-dark">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">المشاريع المنجزة</p>
            <h4 className="text-xl font-black text-gray-800 arabic-number">21 مشروع</h4>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="بحث..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-dark pr-10"
              />
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-dark min-w-[150px]"
            >
              <option value="all">جميع الحالات</option>
              {Object.entries(STATUS_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center gap-2 bg-brand-dark text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-brand-dark/20">
            <Download size={18} />
            <span>تصدير البيانات</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">رقم العقد</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">مسمى المشروع</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">المتعاقد</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">الإنجاز</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">الحالة</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.tr 
                    key={project.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    layout
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="px-6 py-5 text-sm font-bold text-gray-400 arabic-number">{project.id}</td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-gray-800 group-hover:text-brand-dark transition-colors">{project.name}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">القيمة التعاقدية: {project.value}</p>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-600">{project.contractor}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-medium" style={{ width: `${project.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-bold text-gray-500 arabic-number">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${STATUS_COLORS[project.status]}`}>
                        {STATUS_LABELS[project.status]}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-left">
                      <button className="text-brand-dark/40 hover:text-brand-dark transition-colors">
                        <ChevronDown size={20} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectStatusDetails;
