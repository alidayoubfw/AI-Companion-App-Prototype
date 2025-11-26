import React from 'react';
import { Check, X } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Button, Badge, Avatar } from '../ui/Shared';
import { COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

export function CompanionPreview() {
  const { goBack, viewParams } = useNavigation();
  const { t } = useLanguage();
  const id = viewParams?.id;
  const companion = COMPANIONS.find(c => c.id === id) || COMPANIONS[0];

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Full bleed header image/color */}
      <div className={`h-48 ${companion.avatar} relative`}>
        <button 
          onClick={goBack}
          className="absolute top-4 left-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 text-center relative pt-12">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <Avatar 
              src={COMPANION_IMAGES[companion.id]} 
              fallback={companion.name} 
              size="xl" 
              className={`w-20 h-20 border-4 border-white shadow-sm`} 
            />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">{companion.name}</h1>
          <p className="text-teal-600 font-medium mb-4">{t(`role_${companion.id}`)}</p>
          
          <div className="flex justify-center gap-2 mb-6">
            {companion.traits.map(trait => (
              <Badge key={trait} variant="neutral">{t(`trait_${trait}`)}</Badge>
            ))}
          </div>

          <p className="text-slate-600 text-base leading-relaxed">
            {t(`desc_${companion.id}`)}
          </p>
        </div>

        <div className="space-y-6 mb-24">
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">{t('tone_style')}</h3>
            <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-base text-slate-600">{t('formality')}</span>
                <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-slate-400 rounded-full"></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-base text-slate-600">{t('empathy')}</span>
                <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-slate-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3">{t('example_insight')}</h3>
            <div className="bg-teal-50 p-4 rounded-3xl border border-teal-100 text-base text-teal-900 italic">
              {t('example_quote')}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 pb-safe max-w-md mx-auto z-50">
        <Button fullWidth onClick={goBack}>
          {t('customize_it')}
        </Button>
      </div>
    </div>
  );
}
