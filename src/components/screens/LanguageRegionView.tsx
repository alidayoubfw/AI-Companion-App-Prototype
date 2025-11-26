import React, { useState } from 'react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';
import { Globe, Check, MapPin } from 'lucide-react';

export function LanguageRegionView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();
  const [language, setLanguage] = useState('en');
  const [region, setRegion] = useState('ae');

  const Option = ({ selected, onClick, label, subLabel }: any) => (
    <button 
        onClick={onClick}
        className={`w-full p-4 flex items-center justify-between border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors text-left`}
    >
        <div>
            <div className={`font-bold ${selected ? 'text-teal-700' : 'text-slate-900'}`}>{label}</div>
            {subLabel && <div className="text-xs text-slate-400 font-medium mt-0.5">{subLabel}</div>}
        </div>
        {selected && (
            <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center">
                <Check size={14} strokeWidth={3} />
            </div>
        )}
    </button>
  );

  return (
    <div className="bg-slate-50 min-h-full pb-24 flex flex-col">
      <Header title={t('language_region')} onBack={goBack} />

      <div className="p-4 space-y-6">
        
        {/* Language Section */}
        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-2">
                <Globe size={14} />
                {t('app_language')}
            </h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <Option 
                    label={t('english')} 
                    subLabel={t('default_label')} 
                    selected={language === 'en'} 
                    onClick={() => setLanguage('en')} 
                />
                <Option 
                    label={t('arabic')} 
                    subLabel="العربية" 
                    selected={language === 'ar'} 
                    onClick={() => setLanguage('ar')} 
                />
            </div>
        </div>

        {/* Region Section */}
        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-2">
                <MapPin size={14} />
                {t('region_format')}
            </h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <Option 
                    label={t('uae')} 
                    subLabel="AED (د.إ) • DD/MM/YYYY" 
                    selected={region === 'ae'} 
                    onClick={() => setRegion('ae')} 
                />
                <Option 
                    label={t('usa')} 
                    subLabel="USD ($) • MM/DD/YYYY" 
                    selected={region === 'us'} 
                    onClick={() => setRegion('us')} 
                />
                 <Option 
                    label={t('uk')} 
                    subLabel="GBP (£) • DD/MM/YYYY" 
                    selected={region === 'uk'} 
                    onClick={() => setRegion('uk')} 
                />
            </div>
        </div>

      </div>
    </div>
  );
}
