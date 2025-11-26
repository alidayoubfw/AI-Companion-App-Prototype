import React, { useState } from 'react';
import { Check, Plus, ChevronRight } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Button, Header, Avatar } from '../ui/Shared';
import { COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

export function AssignCompanions() {
  const { navigate, goBack } = useNavigation();
  const { t } = useLanguage();
  const [selected, setSelected] = useState<string[]>(['c1']); // Default select one

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(s => s !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleGenerate = () => {
    // Simulate processing again or just go to insights
    navigate('insights', { new: true });
  };

  return (
    <div className="bg-slate-50 min-h-full flex flex-col">
      <Header title={t('all_records')} onBack={goBack} />

      <div className="p-4 flex-1">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">{t('who_analyze')}</h2>
          <p className="text-sm text-slate-500">{t('select_companions')}</p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {COMPANIONS.map(comp => {
            const isSelected = selected.includes(comp.id);
            return (
              <button
                key={comp.id}
                onClick={() => toggle(comp.id)}
                className={`flex items-center gap-4 p-4 rounded-3xl border transition-all ${
                  isSelected 
                    ? 'bg-teal-50 border-teal-500 shadow-sm' 
                    : 'bg-white border-slate-100 hover:border-teal-200'
                }`}
              >
                <Avatar 
                  src={COMPANION_IMAGES[comp.id]} 
                  fallback={comp.name} 
                  size="md" 
                  className="w-12 h-12 rounded-xl" 
                />
                <div className="flex-1 text-left">
                  <h3 className={`font-semibold ${isSelected ? 'text-teal-900' : 'text-slate-900'}`}>
                    {comp.name}
                  </h3>
                  <p className="text-xs text-slate-500">{t(`role_${comp.id}`)}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                  isSelected ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300'
                }`}>
                  {isSelected && <Check size={14} />}
                </div>
              </button>
            );
          })}

          <button 
            onClick={() => navigate('companion-create')}
            className="flex items-center gap-4 p-4 rounded-3xl border border-dashed border-slate-300 text-slate-500 hover:bg-slate-100 hover:border-slate-400 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
              <Plus size={24} />
            </div>
            <span className="font-medium">{t('create_companion')}</span>
          </button>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <Button fullWidth onClick={handleGenerate} disabled={selected.length === 0}>
          {t('generate_insights')}
        </Button>
      </div>
    </div>
  );
}
