import React from 'react';
import { ChevronLeft, Shield, Activity, Zap, Brain, HelpCircle, Lock, Eye, Users, Globe } from 'lucide-react';
import * as Tooltip from '@radix-ui/react-tooltip';

export function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  disabled = false,
  fullWidth = false
}: { 
  children: React.ReactNode, 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger', 
  className?: string,
  onClick?: () => void,
  disabled?: boolean,
  fullWidth?: boolean
}) {
  const base = "h-12 px-6 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-teal-600 text-white shadow-lg shadow-teal-200 hover:bg-teal-700 hover:shadow-teal-300",
    secondary: "bg-teal-50 text-teal-700 hover:bg-teal-100",
    outline: "border-2 border-slate-200 text-slate-700 hover:border-teal-200 hover:bg-teal-50",
    ghost: "text-slate-600 hover:bg-slate-100",
    danger: "bg-red-50 text-red-600 hover:bg-red-100"
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </button>
  );
}

export function Header({ 
  title, 
  onBack, 
  rightAction 
}: { 
  title?: string, 
  onBack?: () => void,
  rightAction?: React.ReactNode 
}) {
  return (
    <header className="h-16 flex items-center justify-between px-4 sticky top-0 bg-white z-40 border-b border-slate-50">
      <div className="flex items-center gap-4 flex-1">
        {onBack && (
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center text-slate-900 hover:bg-slate-50 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="font-bold text-xl text-slate-900 truncate">{title}</h1>
      </div>
      <div className="flex items-center justify-end gap-2">
        {rightAction}
      </div>
    </header>
  );
}

export function Card({ 
  children, 
  className = '', 
  onClick 
}: { 
  children: React.ReactNode, 
  className?: string, 
  onClick?: () => void 
}) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-3xl border border-slate-100 shadow-sm p-5 ${onClick ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function Avatar({ 
  src, 
  alt, 
  fallback, 
  size = 'md',
  className = '' 
}: { 
  src?: string, 
  alt?: string, 
  fallback: string, 
  size?: 'sm' | 'md' | 'lg' | 'xl',
  className?: string
}) {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-base",
    lg: "w-16 h-16 text-lg",
    xl: "w-24 h-24 text-2xl"
  };

  return (
    <div className={`${sizes[size]} rounded-2xl overflow-hidden bg-teal-100 flex items-center justify-center text-teal-600 font-bold relative ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span>{fallback.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

export function Badge({ 
  children, 
  variant = 'neutral',
  className = ''
}: { 
  children: React.ReactNode, 
  variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger',
  className?: string
}) {
  const variants = {
    neutral: "bg-slate-100 text-slate-600",
    brand: "bg-teal-50 text-teal-700",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    danger: "bg-red-50 text-red-700"
  };
  
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function ConfidenceBadge({ score }: { score: number }) {
  let color = 'bg-red-100 text-red-700';
  let icon = <Activity size={12} />;
  
  if (score >= 0.9) {
    color = 'bg-emerald-100 text-emerald-700';
    icon = <Shield size={12} />;
  } else if (score >= 0.7) {
    color = 'bg-amber-100 text-amber-700';
    icon = <HelpCircle size={12} />;
  }

  return (
    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {icon}
      {Math.round(score * 100)}% Confidence
    </div>
  );
}

export function AgentTypeLabel({ type }: { type: 'Assistant' | 'Transformative' }) {
  return (
    <div className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
      type === 'Transformative' ? 'text-purple-600' : 'text-blue-600'
    }`}>
      {type === 'Transformative' ? <Brain size={12} /> : <Zap size={12} />}
      {type}
    </div>
  );
}

export function AutonomyIndicator({ level }: { level: 'Suggestion' | 'Assisted' | 'Automated' }) {
  const levels = {
    'Suggestion': { width: 'w-1/3', color: 'bg-slate-400', label: 'Suggestion Only' },
    'Assisted': { width: 'w-2/3', color: 'bg-teal-500', label: 'AI Assisted' },
    'Automated': { width: 'w-full', color: 'bg-emerald-500', label: 'Fully Automated' }
  };

  const config = levels[level];

  return (
    <div className="flex flex-col gap-1">
      <div className="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full ${config.color} ${config.width} rounded-full`} />
      </div>
      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">{config.label}</span>
    </div>
  );
}

export function PrivacyLabel({ level }: { level: 'Private' | 'Team' | 'Public' }) {
  const config = {
    'Private': { icon: Lock, text: 'Private', color: 'text-slate-500' },
    'Team': { icon: Users, text: 'Team', color: 'text-blue-500' },
    'Public': { icon: Globe, text: 'Public', color: 'text-emerald-500' }
  };

  const { icon: Icon, text, color } = config[level] || config['Private'];

  return (
    <div className={`flex items-center gap-1 text-xs font-medium ${color}`}>
      <Icon size={12} />
      {text}
    </div>
  );
}

