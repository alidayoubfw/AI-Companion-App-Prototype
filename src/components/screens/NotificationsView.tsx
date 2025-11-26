import React from 'react';
import { ChevronLeft, Sparkles, Calendar, MoreHorizontal } from 'lucide-react';
import { useNavigation } from '../NavigationContext';
import { useLanguage } from '../LanguageContext';

export function NotificationsView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-10 border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900">{t('notifications')}</h1>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
            <MoreHorizontal size={24} />
          </button>
        </div>
        <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('recent')}</span>
            <span className="text-xs font-bold text-teal-600 cursor-pointer hover:text-teal-700">{t('mark_all_read')}</span>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4 flex flex-col gap-3">
        {/* Daily Insight */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 relative overflow-hidden">
            <div className="absolute top-4 right-4 w-2 h-2 bg-teal-500 rounded-full"></div>
            <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shrink-0">
                <Sparkles size={20} />
            </div>
            <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t('daily_insight_ready')}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-2">{t('daily_insight_desc')}</p>
                <span className="text-[10px] font-bold text-slate-400">{t('time_2_min')}</span>
            </div>
        </div>

        {/* Voice Note Synced */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 relative overflow-hidden">
            <div className="absolute top-4 right-4 w-2 h-2 bg-teal-500 rounded-full"></div>
            <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                 <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-54.5-92-54.7-91.9zM232.9 67.4c23.6-25.5 19.7-66.8 19.7-66.8-22.1.4-48.5 13.5-66 33.2-16 17.8-23.8 47.1-21.2 67.1 25.6 2.4 47.5-12.3 67.5-33.5z" />
                 </svg>
            </div>
            <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t('voice_note_synced')}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-2">{t('voice_note_desc')}</p>
                <span className="text-[10px] font-bold text-slate-400">{t('time_5_min')}</span>
            </div>
        </div>

        {/* Upcoming Meeting */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 relative overflow-hidden">
            <div className="absolute top-4 right-4 w-2 h-2 bg-teal-500 rounded-full"></div>
            <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Calendar size={20} />
            </div>
            <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t('upcoming_meeting')}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-2">{t('upcoming_meeting_desc')}</p>
                <span className="text-[10px] font-bold text-slate-400">{t('time_10_min')}</span>
            </div>
        </div>

        <div className="mt-4 text-center">
            <span className="text-xs text-slate-400">{t('no_notifications')}</span>
        </div>
      </div>
    </div>
  );
}
