/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subValue?: string;
  color?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isUp: boolean;
  };
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, unit, subValue, color = 'brand-dark', icon, trend }) => {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-white p-4 rounded-xl border-r-4 border-brand-dark shadow-utility transition-all duration-300 flex flex-col"
      style={{ borderRightColor: `var(--color-${color})` }}
    >
      <div className="flex justify-between items-start mb-2">
        <p className="text-[#666] text-[11px] font-bold uppercase">{title}</p>
        <div className="text-brand-dark opacity-30">
          {icon}
        </div>
      </div>
      
      <div className="mt-auto">
        <div className="flex items-baseline gap-1">
          <h3 className="text-[20px] font-black text-brand-dark arabic-number leading-tight">{value}</h3>
          {unit && <span className="text-[10px] text-[#888] font-bold">{unit}</span>}
        </div>
        {subValue && <p className="text-[10px] text-gray-400 mt-1 font-medium">{subValue}</p>}
        {trend && (
          <div className={`mt-2 flex items-center gap-1 text-[10px] font-bold ${trend.isUp ? 'text-green-600' : 'text-red-600'}`}>
            <span>{trend.isUp ? '↑' : '↓'}</span>
            <span>{trend.value}%</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const ProgressRing: React.FC<{ percentage: number; color?: string; size?: number; stroke?: number }> = ({ 
  percentage, 
  color = '#1d5d53', 
  size = 120, 
  stroke = 12 
}) => {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          className="text-gray-100"
          strokeWidth={stroke}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xl font-black text-gray-800 arabic-number">{percentage}%</span>
      </div>
    </div>
  );
};

export const ProgressBar: React.FC<{ percentage: number; label: string; count: number; color: string }> = ({ 
  percentage, 
  label, 
  count, 
  color 
}) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs">
        <span className="text-gray-600 font-bold">{label}</span>
        <span className="text-gray-400 arabic-number">{count}</span>
      </div>
      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; icon?: React.ReactNode }> = ({ title, subtitle, icon }) => (
  <div className="flex items-center justify-between mb-6">
    <div className="flex items-center gap-3">
      {icon && <div className="text-brand-dark">{icon}</div>}
      <div>
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
      </div>
    </div>
    <div className="h-px flex-1 bg-gray-100 mx-6 hidden md:block"></div>
  </div>
);
