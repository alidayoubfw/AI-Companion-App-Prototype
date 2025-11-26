import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Share2, MoreHorizontal, Users, Shield, ArrowRight, Zap, Smartphone, Watch, Laptop } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header, Avatar, Button, Badge, PrivacyLabel } from '../ui/Shared';
import { RECENT_CONVERSATIONS, COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

export function ConversationDetails() {
  const { goBack, viewParams, navigate } = useNavigation();
  const { t } = useLanguage();
  const id = viewParams?.id;
  const conversation = RECENT_CONVERSATIONS.find(c => c.id === id) || RECENT_CONVERSATIONS[0];

  return (
    <div className="bg-white min-h-full flex flex-col">
      <Header 
        title={t(`conv_title_${conversation.id}`) || conversation.title} 
        onBack={goBack}
        rightAction={<MoreHorizontal size={20} className="text-slate-600" />}
      />

      {/* Sub-header info */}
      <div className="px-4 py-4 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
           <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span>{conversation.date}</span>
            <span>•</span>
            <span>{conversation.duration}</span>
            {(conversation.source === 'mobile' || conversation.source === 'watch') && (
               <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200">
                  {conversation.source === 'mobile' ? <Smartphone size={12} /> : <Watch size={12} />}
                  <span>{conversation.source === 'mobile' ? t('mobile_app') : t('apple_watch')}</span>
               </div>
            )}
          </div>
          <div className="flex items-center gap-2">
             <PrivacyLabel level={conversation.privacyLevel} />
             <span className="text-sm text-slate-300">|</span>
             <span className="text-sm text-slate-400">{conversation.context}</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('insights')}
          className="flex items-center justify-center w-full sm:w-auto gap-1 text-sm font-semibold text-[rgb(255,255,255)] bg-[rgb(0,150,137)] px-4 py-2 rounded-full transition-colors hover:bg-teal-100"
        >
          {t('view_insights')} <ArrowRight size={16} />
        </button>
      </div>

      {/* Anticipatory Suggestion (Contextual) */}
      <div className="bg-teal-50/50 px-4 py-3 flex items-center justify-between border-b border-teal-50">
        <div className="flex items-center gap-2 text-sm text-teal-900">
          <Zap size={16} className="text-teal-500 fill-teal-500" />
          <span className="font-medium">{t('suggested_task')}</span>
        </div>
        <button className="text-xs font-semibold text-teal-600 hover:underline">{t('apply')}</button>
      </div>

      {/* Transcript Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-32">
        {/* Participating Companions */}
        {conversation.companions && conversation.companions.length > 0 && (
           <div className="mb-4">
             <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{t('active_companions')}</h3>
             <div className="flex flex-wrap gap-2">
               {conversation.companions.map(compId => {
                 const comp = COMPANIONS.find(c => c.id === compId);
                 if (!comp) return null;
                 return (
                   <div key={compId} className="flex items-center gap-2 bg-slate-50 pl-2 pr-3 py-1.5 rounded-full border border-slate-100">
                     <Avatar 
                       src={COMPANION_IMAGES[comp.id]} 
                       fallback={comp.name} 
                       size="sm" 
                       className="w-6 h-6 text-[10px]" 
                     />
                     <span className="text-sm font-medium text-slate-700">{comp.name}</span>
                     <span className="text-[10px] text-slate-400 border-l border-slate-200 pl-2 ml-1">{comp.type}</span>
                   </div>
                 );
               })}
             </div>
           </div>
        )}

        {conversation.transcript.length > 0 ? (
          conversation.transcript.map((entry, i) => (
            <div key={i} className="flex gap-3 group">
              <Avatar 
                fallback={entry.speaker} 
                size="md" 
                className={entry.speaker === 'Alex' ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-600'} 
              />
              <div className="flex-1">
                <div className="flex items-baseline justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-base text-slate-900">{entry.speaker}</span>
                    {entry.privacyLabel && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded-full border border-slate-200 hidden group-hover:inline-block transition-opacity">
                        {entry.privacyLabel}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-slate-400 font-mono">{entry.timestamp}</span>
                </div>
                <p className="text-slate-700 text-base leading-relaxed">{entry.text}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-400">
            <p className="text-base">{t('no_transcript')}</p>
          </div>
        )}
      </div>

      {/* Player Controls (Sticky Bottom) */}
      <div className="bg-white border-t border-slate-100 p-4 pb-safe sticky bottom-0 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-4">
           {/* Progress Bar */}
           <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-teal-500 w-1/3 rounded-full"></div>
           </div>
           
           {/* Buttons */}
           <div className="flex items-center justify-between px-4">
             <button className="text-slate-400 hover:text-slate-600"><SkipBack size={24} /></button>
             <button className="w-14 h-14 bg-teal-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-teal-200 active:scale-95 transition-transform">
               <Pause size={24} fill="currentColor" />
             </button>
             <button className="text-slate-400 hover:text-slate-600"><SkipForward size={24} /></button>
           </div>
        </div>
      </div>
    </div>
  );
}
