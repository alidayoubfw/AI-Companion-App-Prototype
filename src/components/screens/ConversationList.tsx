import React, { useState } from 'react';
import { Search, Filter, Mic, Calendar, Clock, ChevronRight, Smartphone, Watch, Laptop, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { useNavigation } from '../../App';
import { Card, Avatar } from '../ui/Shared';
import { RECENT_CONVERSATIONS, COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';
import { ASSETS } from '../assets';

const SourceIcon = ({ source }: { source: 'mobile' | 'watch' | 'desktop' }) => {
  if (source === 'mobile') return <Smartphone size={14} className="text-slate-400" />;
  if (source === 'watch') return <Watch size={14} className="text-slate-400" />;
  return <Laptop size={14} className="text-slate-400" />;
};

export function ConversationList() {
  const { navigate } = useNavigation();
  const { t } = useLanguage();
  const [search, setSearch] = useState('');

  const filtered = RECENT_CONVERSATIONS.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.preview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24 px-4 pt-4 min-h-full bg-slate-50">
      {/* Simple Clean Header like Image 3 */}
      <div className="flex items-center justify-between mb-6">
         <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ rotate: 15, scale: 1.1, transition: { type: "spring", stiffness: 300 } }}
            className="w-10 h-10 flex items-center justify-center text-teal-600 cursor-pointer"
         >
            <img src={ASSETS.logo} alt="Logo" className="w-8 h-8" />
         </motion.div>
         <div className="flex items-center gap-4 text-slate-600">
            <Search size={24} />
            <Bell size={24} />

         </div>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 mb-6">{t('all_records')}</h1>

      {/* Search & Filter - Rounder */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder={t('search_conversations')}
            className="w-full h-12 pl-11 pr-4 bg-white border border-slate-200 rounded-full text-base focus:outline-none focus:border-teal-500 transition-colors shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 shadow-sm">
          <Filter size={20} />
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(conv => (
          <Card 
            key={conv.id} 
            onClick={() => navigate('conversation-details', { id: conv.id })}
            className="group hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-600 transition-colors">{t(`conv_title_${conv.id}`) || conv.title}</h3>
              <span className="text-sm text-slate-400">{conv.date}</span>
            </div>
            <p className="text-base text-slate-500 line-clamp-2 mb-4">{t(`conv_preview_${conv.id}`) || conv.preview}</p>
            
            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  {conv.duration}
                </div>
                
                {(conv.source === 'mobile' || conv.source === 'watch') && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
                     {conv.source === 'mobile' ? <Smartphone size={14} /> : <Watch size={14} />}
                     <span>{conv.source === 'mobile' ? t('mobile_app') : t('apple_watch')}</span>
                  </div>
                )}
                
                <div className="flex -space-x-2">
                  {conv.companions.slice(0, 3).map((cid) => {
                    const comp = COMPANIONS.find(c => c.id === cid);
                    if (!comp) return null;
                    return (
                      <Avatar 
                        key={cid}
                        src={COMPANION_IMAGES[cid]} 
                        fallback={comp.name} 
                        size="sm" 
                        className="w-6 h-6 border-2 border-white text-[10px]" 
                      />
                    );
                  })}
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
