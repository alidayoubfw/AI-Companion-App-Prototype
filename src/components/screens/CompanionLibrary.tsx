import React, { useState } from 'react';
import { Search, Plus, Zap, Brain, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigation } from '../../App';
import { Card, Badge, Avatar, AgentTypeLabel, Header } from '../ui/Shared';
import { COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

export function CompanionLibrary() {
  const { navigate, goBack } = useNavigation();
  const { t } = useLanguage();
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Assistants', 'Transformative', 'Productivity', 'Creativity'];
  
  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'All': return t('cat_all');
      case 'Assistants': return t('cat_assistants');
      case 'Transformative': return t('cat_transformative');
      case 'Productivity': return t('cat_productivity');
      case 'Creativity': return t('cat_creativity');
      default: return cat;
    }
  };

  const filteredCompanions = COMPANIONS.filter(c => {
    if (category === 'All') return true;
    if (category === 'Assistants') return c.type === 'Assistant';
    if (category === 'Transformative') return c.type === 'Transformative';
    return true; // Mock implementation for other categories
  });

  return (
    <div className="pb-24 px-4 pt-4 min-h-full bg-slate-50">
      <Header 
        title="Companions Library" 
      />

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar mb-4 mt-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              category === cat 
                ? 'bg-[#009689] text-white' 
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredCompanions.map(comp => (
          <Card 
            key={comp.id} 
            onClick={() => navigate('companion-preview', { id: comp.id })}
            className="flex flex-col items-center p-4 text-center gap-3 h-full hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="absolute top-2 right-2">
              {comp.type === 'Assistant' ? (
                <div className="p-1 bg-blue-50 rounded-full text-blue-600"><Zap size={14} /></div>
              ) : (
                <div className="p-1 bg-purple-50 rounded-full text-purple-600"><Brain size={14} /></div>
              )}
            </div>
            
            <div className="relative">
              <Avatar 
                src={COMPANION_IMAGES[comp.id]} 
                fallback={comp.name} 
                size="xl" 
                className="w-20 h-20 mb-1 shadow-sm ring-4 ring-transparent group-hover:ring-teal-50 transition-all" 
              />
              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white ${
                comp.autonomyLevel === 'Automated' ? 'bg-emerald-500' : comp.autonomyLevel === 'Assisted' ? 'bg-teal-500' : 'bg-slate-400'
              }`}>
                {comp.autonomyLevel[0]}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-900">{comp.name}</h3>
              <p className="text-sm text-teal-600 font-medium">{t(`role_${comp.id}`)}</p>
            </div>

            <div className="w-full pt-3 border-t border-slate-50 mt-auto flex flex-col gap-2">
               <div className="flex flex-wrap justify-center gap-1">
                  {comp.traits.slice(0, 2).map(trait => (
                    <span key={trait} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md uppercase tracking-wide">
                      {t(`trait_${trait}`)}
                    </span>
                  ))}
               </div>
            </div>
          </Card>
        ))}

        {/* Create New Agent Card */}
        <Card 
          onClick={() => navigate('companion-create')}
          className="flex flex-col items-center justify-center p-4 text-center gap-3 h-full min-h-[240px] border-2 border-dashed border-slate-300 hover:border-teal-500 hover:bg-teal-50/50 transition-all group cursor-pointer bg-transparent shadow-none"
        >
           <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-teal-100 group-hover:text-teal-600 transition-colors mb-2">
             <Plus size={32} />
           </div>
           <h3 className="font-bold text-slate-500 group-hover:text-teal-700 transition-colors">Create New Companion</h3>
           <p className="text-xs text-slate-400 group-hover:text-teal-600/70 px-4">
             {t('create_agent_desc')}
           </p>
        </Card>
      </div>
    </div>
  );
}
