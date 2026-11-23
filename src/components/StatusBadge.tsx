import React from 'react';
import { CheckCircle2, AlertTriangle, AlertOctagon, HelpCircle } from 'lucide-react';
import { MachineStatus, AlertPriority } from '../types';

interface StatusBadgeProps {
  status: MachineStatus;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  label, 
  size = 'md' 
}) => {
  const configs = {
    normal: {
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: <CheckCircle2 className={size === 'sm' ? 'w-3.5 h-3.5 text-emerald-600' : 'w-4 h-4 text-emerald-600'} />,
      defaultText: 'Normal'
    },
    perhatian: {
      bg: 'bg-amber-50 text-amber-900 border-amber-200',
      icon: <AlertTriangle className={size === 'sm' ? 'w-3.5 h-3.5 text-amber-600' : 'w-4 h-4 text-amber-600'} />,
      defaultText: 'Perhatian'
    },
    gangguan: {
      bg: 'bg-rose-50 text-rose-900 border-rose-200',
      icon: <AlertOctagon className={size === 'sm' ? 'w-3.5 h-3.5 text-rose-600' : 'w-4 h-4 text-rose-600'} />,
      defaultText: 'Gangguan'
    }
  };

  const current = configs[status] || configs.normal;

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs font-semibold px-2.5 py-1 gap-1.5',
    lg: 'text-sm font-semibold px-3 py-1.5 gap-2'
  }[size];

  return (
    <span className={`inline-flex items-center rounded-md border ${current.bg} ${sizeStyles} select-none`}>
      {current.icon}
      <span>{label || current.defaultText}</span>
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: AlertPriority }> = ({ priority }) => {
  const configs = {
    kritis: {
      bg: 'bg-rose-100 text-rose-900 border-rose-300',
      text: 'Prioritas Kritis'
    },
    sedang: {
      bg: 'bg-amber-100 text-amber-900 border-amber-300',
      text: 'Prioritas Sedang'
    },
    info: {
      bg: 'bg-blue-50 text-blue-800 border-blue-200',
      text: 'Informasi Rutin'
    }
  };

  const current = configs[priority];

  return (
    <span className={`inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded border ${current.bg}`}>
      {current.text}
    </span>
  );
};
