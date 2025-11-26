import React, { useState, useEffect } from 'react';
import { motion } from "motion/react";
import { Mic, Square, Lock, Unlock, X, Pause, Play, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigation } from '../../App';
import { Button } from '../ui/Shared';

type RecordingState = 'permission' | 'active' | 'locked' | 'paused' | 'processing';

export function RecordingFlow() {
  const { navigate, goBack } = useNavigation();
  const { t } = useLanguage();
  const [state, setState] = useState<RecordingState>('permission');
  const [time, setTime] = useState(0);

  // Timer logic
  useEffect(() => {
    let interval: any;
    if (state === 'active' || state === 'locked') {
      interval = setInterval(() => setTime(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [state]);

  // Processing logic - Auto-navigate after 3 seconds
  useEffect(() => {
    if (state === 'processing') {
      const timer = setTimeout(() => {
        navigate('assign-companions');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state, navigate]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Permission Screen
  if (state === 'permission') {
    return (
      <div className="fixed inset-x-0 top-0 bottom-0 max-w-md mx-auto bg-white z-50 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300 border-x border-slate-100">
        <div className="w-32 h-32 bg-teal-50 rounded-full flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 bg-teal-100 rounded-full animate-ping opacity-20"></div>
          <Mic size={48} className="text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-3">{t('enable_microphone')}</h2>
        <p className="text-slate-500 mb-8 max-w-xs">
          {t('mic_access_desc')}
        </p>
        <div className="w-full space-y-3">
          <Button 
            fullWidth 
            onClick={() => setState('active')}
          >
            {t('enable_microphone')}
          </Button>
          <Button 
            variant="ghost" 
            fullWidth 
            onClick={goBack}
          >
            {t('maybe_later')}
          </Button>
        </div>
      </div>
    );
  }

  // Processing Screen
  if (state === 'processing') {
    return (
      <div className="fixed inset-0 bg-teal-600 z-50 flex flex-col items-center justify-center text-white">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-24 h-24 bg-white rounded-full blur-xl opacity-50 mb-8"
        />
        <h2 className="text-2xl font-semibold mb-2">{t('analyzing_conversation')}</h2>
        <p className="text-teal-200 text-base">{t('generating_insights')}</p>
      </div>
    );
  }

  // Active / Locked / Paused Screens
  return (
    <div className="fixed inset-x-0 top-0 bottom-0 max-w-md mx-auto bg-slate-900 z-50 flex flex-col text-white shadow-xl">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6">
        <div className="w-10">
          {state === 'paused' && (
            <button onClick={() => setState('active')} className="p-2 bg-white/10 rounded-full">
              <X size={20} />
            </button>
          )}
        </div>
        <div className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium tracking-wider uppercase flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          {t('recording')}
        </div>
        <div className="w-10"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full">
        {/* Timer */}
        <div className="text-7xl font-mono font-light mb-12 tracking-tighter">
          {formatTime(time)}
        </div>

        {/* Waveform Visualization Placeholder */}
        <div className="h-32 flex items-center gap-1 mb-16">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 bg-teal-400 rounded-full"
              animate={{ 
                height: state === 'paused' ? 10 : [10, Math.random() * 60 + 20, 10] 
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.5, 
                delay: i * 0.05,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="w-full px-8 pb-12">
          {state === 'locked' ? (
            <div className="flex flex-col items-center">
               <button 
                onClick={() => setState('active')}
                className="flex flex-col items-center gap-3 text-teal-300 hover:text-white transition-colors"
              >
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                  <Unlock size={24} />
                </div>
                <span className="text-base font-medium">{t('tap_to_unlock')}</span>
              </button>
            </div>
          ) : state === 'paused' ? (
            <div className="flex items-center justify-center gap-8">
               <button 
                onClick={() => setState('active')}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-white">
                  <Play size={24} fill="currentColor" />
                </div>
                <span className="text-sm font-medium opacity-70">{t('resume')}</span>
              </button>

              <button 
                onClick={() => setState('processing')}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-teal-900/50">
                  <Check size={32} strokeWidth={3} />
                </div>
                <span className="text-sm font-medium opacity-70">{t('save')}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6">
               {/* Stop Button */}
              <button 
                onClick={() => setState('paused')}
                className="w-20 h-20 bg-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/30 hover:scale-105 transition-transform active:scale-95"
              >
                <Square size={32} fill="currentColor" />
              </button>

              {/* Swipe to Lock Hint */}
              <button 
                onClick={() => setState('locked')}
                className="flex flex-col items-center gap-2 text-slate-400 mt-4 opacity-50 hover:opacity-100 transition-opacity"
              >
                <Lock size={16} />
                <span className="text-sm uppercase tracking-wide">{t('swipe_to_lock')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
