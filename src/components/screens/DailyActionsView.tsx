import React, { useState } from 'react';
import { ChevronLeft, Mic, Sparkles, Search, Filter, Play, Plus } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Avatar } from '../ui/Shared';
import { COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

export function DailyActionsView() {
  const { goBack, navigate } = useNavigation();
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');

  const getActionTitle = (id: string, defaultTitle: string) => {
      switch(id) {
          case 'a1': return t('start_standup');
          case 'a2': return t('brainstorm_idea');
          case 'a3': return t('fact_check_stmt');
          case 'a4': return t('practice_conv');
          case 'a5': return t('draft_email');
          case 'a6': return t('summarize_doc');
          default: return defaultTitle;
      }
  };

  const getFilterLabel = (filter: string) => {
      switch(filter) {
          case 'All': return t('filter_all');
          case 'Meetings': return t('filter_meetings');
          case 'Creative': return t('filter_creative');
          case 'Productivity': return t('filter_productivity');
          default: return filter;
      }
  };

  const actions = [
    {
      id: 'a1',
      title: 'Start Daily Standup',
      type: 'Meeting',
      companionId: 'c1', // Amir
      color: 'bg-[#004D40]' // Deep teal
    },
    {
      id: 'a2',
      title: 'Brainstorm Idea',
      type: 'Creative',
      companionId: 'c2', // Layla
      color: 'bg-[#004D40]'
    },
    {
      id: 'a3',
      title: 'Fact Check Statement',
      type: 'Analysis',
      companionId: 'c3', // Haris
      color: 'bg-[#004D40]'
    },
    {
      id: 'a4',
      title: 'Practice Difficult Conversation',
      type: 'Coaching',
      companionId: 'c4', // Amina
      color: 'bg-[#004D40]'
    },
    {
      id: 'a5',
      title: 'Draft Email Response',
      type: 'Writing',
      companionId: 'c1',
      color: 'bg-[#004D40]'
    },
    {
      id: 'a6',
      title: 'Summarize Document',
      type: 'Productivity',
      companionId: 'c3',
      color: 'bg-[#004D40]'
    }
  ];

  return (
    <div className="min-h-full bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-slate-900">{t('daily_actions')}</h1>
        </div>
        <button className="p-2 text-teal-600 bg-teal-50 rounded-full">
          <Search size={20} />
        </button>
      </div>

      {/* Filters */}
      <div className="px-4 py-4 flex gap-2 overflow-x-auto no-scrollbar">
        {['All', 'Meetings', 'Creative', 'Productivity'].map((filter) => (
          <button 
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              activeFilter === filter ? 'bg-teal-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {getFilterLabel(filter)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {actions.map(action => {
           const companion = COMPANIONS.find(c => c.id === action.companionId);
           return (
            <div 
              key={action.id}
              onClick={() => navigate('recording')}
              className="aspect-square bg-[#0F5A53] rounded-[2rem] p-5 flex flex-col justify-between cursor-pointer hover:opacity-90 transition-opacity shadow-sm relative overflow-hidden"
            >
              {/* Background Gradient/Texture */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
              
              <div className="flex items-center gap-2 relative z-10">
                <Avatar 
                  src={COMPANION_IMAGES[action.companionId]} 
                  fallback={companion?.name} 
                  size="sm" 
                  className="w-8 h-8 ring-2 ring-white/20 shadow-lg" 
                />
                <span className="text-[10px] font-bold text-teal-100 uppercase tracking-wider opacity-90">
                  {action.type}
                </span>
              </div>
              
              <h3 className="text-white font-bold text-lg leading-tight relative z-10">
                {getActionTitle(action.id, action.title)}
              </h3>
            </div>
           );
        })}
        
        {/* New Custom Action */}
        <div className="aspect-square bg-white border-2 border-dashed border-slate-300 rounded-[2rem] p-5 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors text-slate-400 hover:text-teal-600 hover:border-teal-300">
           <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
             <Plus size={24} className="text-slate-400" />
           </div>
           <span className="text-sm font-bold">{t('new_action')}</span>
        </div>
      </div>
    </div>
  );
}
