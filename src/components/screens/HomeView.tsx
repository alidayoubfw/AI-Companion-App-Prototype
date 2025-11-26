import React, { useState } from 'react';
import { Mic, ChevronRight, Sparkles, Calendar, Clock, Zap, Play, Smartphone, Watch, Laptop, Search, Bell, Menu, Home, Grid, LifeBuoy, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigation } from '../NavigationContext';
import { useLanguage } from '../LanguageContext';
import { COMPANIONS, RECENT_CONVERSATIONS } from '../data';
import { Avatar, Card, Badge, AgentTypeLabel } from '../ui/Shared';
import { COMPANION_IMAGES } from '../CompanionAssets';
import { ASSETS } from '../assets';

export function HomeView() {
  const { navigate } = useNavigation();
  const { t, language, setLanguage } = useLanguage();

  // Get time of day for greeting
  const hour = new Date().getHours();
  const greetingKey = hour < 12 ? 'greeting_morning' : hour < 18 ? 'greeting_afternoon' : 'greeting_evening';
  const greeting = t(greetingKey);
  
  return (
    <div className="bg-slate-50 min-h-full flex flex-col relative">
      
      {/* Top Section (Teal Background) */}
      <div className="bg-gradient-to-b from-teal-900 to-teal-800 pt-12 pb-32 px-6 rounded-b-[2.5rem] relative z-0">
         {/* Header Row */}
         <div className="flex justify-between items-center mb-8 -mt-2">
            <div className="flex items-center gap-3">
               <motion.div 
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ scale: 1.05, rotate: 5, transition: { duration: 0.3 } }}
                  className="w-10 h-10 rounded-full bg-teal-700/50 flex items-center justify-center border border-teal-600/50 cursor-pointer"
               >
                  <img src={ASSETS.logo} alt="Logo" className="w-6 h-6 opacity-80 invert brightness-0" />
               </motion.div>
               <div>
                  <span className="text-teal-200 text-xs font-medium block uppercase tracking-wider">{t('welcome_back')}</span>
                  <span className="text-white font-bold text-lg">{greeting}</span>
               </div>
            </div>
            <div className="flex items-center gap-3 text-white/90">
               <button 
                  onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                  className="w-10 h-10 rounded-full bg-teal-800/50 flex items-center justify-center border border-teal-700/50 hover:bg-teal-700 transition-colors text-white font-bold text-xs"
               >
                  {language === 'en' ? 'AR' : 'EN'}
               </button>

               <button 
                 onClick={() => navigate('notifications')}
                 className="w-10 h-10 rounded-full bg-teal-800/50 flex items-center justify-center border border-teal-700/50 hover:bg-teal-700 transition-colors relative"
               >
                 <Bell size={20} />
                 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-teal-800"></span>
               </button>
            </div>
         </div>

         {/* Centered Record Action (Replaces Daily Actions) */}
         <div className="flex flex-col items-center justify-center py-6 pb-10">
            <div className="relative mb-6 group cursor-pointer" onClick={() => navigate('recording')}>
               {/* Pulse Rings */}
               <div className="absolute inset-0 bg-teal-500 rounded-full animate-ping opacity-20 duration-1000"></div>
               <div className="absolute inset-[-12px] bg-teal-400/10 rounded-full animate-pulse duration-2000"></div>
               <motion.div className="absolute inset-[-24px] bg-teal-400/5 rounded-full" animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.98, 1.05, 0.98] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}></motion.div>
               
               {/* Main Button */}
               <div className="w-28 h-28 bg-gradient-to-br from-white to-teal-50 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.2)] relative z-10 group-active:scale-95 transition-all duration-300 border-4 border-teal-800/30">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/80 to-transparent opacity-50"></div>
                  <Mic size={48} className="text-teal-600 drop-shadow-sm relative z-10 group-hover:scale-110 transition-transform duration-300" strokeWidth={2} />
               </div>
            </div>
            
            <h2 className="text-white text-xl font-bold mb-2 tracking-tight">{t('start_new_record')}</h2>
            <p className="text-teal-200/80 text-sm font-medium text-center whitespace-nowrap">
               {t('tap_to_record')}
            </p>
         </div>
      </div>

      {/* Main Content (Overlapping) */}
      <div className="-mt-16 px-4 pb-24 z-10 flex flex-col gap-6">
        
        {/* My Widgets (White Sheet) */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100/50 flex flex-col gap-6">
           <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{t('todays_focus')}</h3>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">{t('today')}</span>
           </div>

           {/* Item 1: Strategy */}
           <div className="flex items-start gap-4 pb-6 border-b border-slate-50">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                 <Sparkles size={24} />
              </div>
              <div>
                 <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900 text-base">{t('strategic_insight')}</h4>
                    <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full border border-teal-100">
                       {t('personalized')}
                    </span>
                 </div>
                 <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    "{t('strategic_insight_desc')}"
                 </p>
              </div>
           </div>

           {/* Item 2: Meeting Prep */}
           <div className="flex items-start gap-4 pb-6 border-b border-slate-50">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                 <Calendar size={24} />
              </div>
              <div>
                 <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900 text-base">{t('quick_meeting_prep')}</h4>
                    <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full border border-purple-100">
                       {t('action')}
                    </span>
                 </div>
                 <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    "{t('quick_meeting_prep_desc')}"
                 </p>
              </div>
           </div>

           {/* Item 3: Wellness */}
           <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                 <LifeBuoy size={24} />
              </div>
              <div>
                 <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900 text-base">{t('wellness_check')}</h4>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                       {t('health')}
                    </span>
                 </div>
                 <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    "{t('wellness_check_desc')}"
                 </p>
              </div>
           </div>
        </div>



        {/* Make Life Easier (Companions) */}
        <div>
           <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-lg font-bold text-slate-900">{t('daily_actions')}</h3>
               <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-teal-50 border border-teal-100 text-[10px] font-medium text-teal-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></div>
                  {t('secure')}
               </div>
           </div>
           
           <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar">
               <div 
                  onClick={() => navigate('recording')}
                  className="min-w-[150px] h-[150px] bg-[#145359] border border-[#1A5F65] p-4 rounded-[1.5rem] flex flex-col justify-between shadow-sm hover:bg-[#1A5F65] transition-all cursor-pointer group"
               >
                  <div className="flex items-center gap-2">
                     <Avatar src={COMPANION_IMAGES['c1']} fallback="AM" size="sm" className="w-8 h-8 text-[10px] ring-2 ring-[#1A5F65]" />
                     <span className="text-[11px] font-bold text-teal-100 uppercase tracking-wider">{t('meeting')}</span>
                  </div>
                  <span className="text-lg font-bold text-white leading-tight">{t('start_standup')}</span>
               </div>
               
               <div 
                  onClick={() => navigate('recording')}
                  className="min-w-[150px] h-[150px] bg-[#145359] border border-[#1A5F65] p-4 rounded-[1.5rem] flex flex-col justify-between shadow-sm hover:bg-[#1A5F65] transition-all cursor-pointer group"
               >
                  <div className="flex items-center gap-2">
                     <Avatar src={COMPANION_IMAGES['c2']} fallback="LA" size="sm" className="w-8 h-8 text-[10px] ring-2 ring-[#1A5F65]" />
                     <span className="text-[11px] font-bold text-teal-100 uppercase tracking-wider">{t('creative')}</span>
                  </div>
                  <span className="text-lg font-bold text-white leading-tight">{t('brainstorm_new_idea')}</span>
               </div>
               
               <div 
                  onClick={() => navigate('daily-actions')}
                  className="min-w-[150px] h-[150px] bg-slate-50 border border-slate-200 p-4 rounded-[1.5rem] flex flex-col gap-2 hover:bg-slate-100 transition-colors cursor-pointer justify-center items-center text-center"
               >
                  <span className="text-xs font-bold text-slate-500">{t('view_all_actions')}</span>
               </div>
           </div>
        </div>

        {/* Explore More (Recent) */}
        <div>
           <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-lg font-bold text-slate-900">{t('all_records')}</h3>
              <button onClick={() => navigate('conversations')} className="text-sm font-semibold text-teal-600">{t('view_all')}</button>
           </div>
           
           <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar">
              {RECENT_CONVERSATIONS.slice(0, 4).map(conv => (
                 <div 
                    key={conv.id}
                    onClick={() => navigate('conversation-details', { id: conv.id })}
                    className="min-w-[280px] bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col gap-4 group hover:shadow-md transition-all"
                 >
                    <div className="flex items-start justify-between">
                       <div className="flex-1 pr-4">
                          <h4 className="font-bold text-slate-900 mb-1 text-base group-hover:text-teal-700 transition-colors leading-snug">{t(`conv_title_${conv.id}`) || conv.title}</h4>
                          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                             {t(`conv_preview_${conv.id}`) || conv.preview}
                          </p>
                       </div>
                       <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center shrink-0">
                          {conv.context === 'Meeting' ? <Calendar size={20} /> : <Mic size={20} />}
                       </div>
                    </div>
                    
                    <div className="mt-auto flex items-center justify-between pt-2">
                       <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                          <div className="flex items-center gap-1">
                             <Clock size={14} />
                             <span>{conv.duration}</span>
                          </div>
                          {(conv.source === 'mobile' || conv.source === 'watch') && (
                             <div className="flex items-center gap-1 pl-2 border-l border-slate-200 text-slate-500">
                                {conv.source === 'mobile' ? <Smartphone size={14} /> : <Watch size={14} />}
                                <span>{conv.source === 'mobile' ? t('mobile_app') : t('apple_watch')}</span>
                             </div>
                          )}
                       </div>
                       <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors">
                          <ChevronRight size={18} />
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 pb-safe z-50 flex justify-between items-end shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">

         



      </div>
    </div>
  );
}
