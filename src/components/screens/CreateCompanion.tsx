import React, { useState } from 'react';
import { Camera, ChevronRight, Zap, Brain, Check, Shield, Lock } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header, Button, Card, Badge } from '../ui/Shared';

export function CreateCompanion() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();
  const [step, setStep] = useState(1);

  // State for form
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [agentType, setAgentType] = useState<'Assistant' | 'Transformative'>('Assistant');
  const [autonomyLevel, setAutonomyLevel] = useState<'Suggestion' | 'Assisted' | 'Automated'>('Suggestion');

  return (
    <div className="bg-slate-50 min-h-full flex flex-col">
      <Header title={step === 1 ? t('create_identity') : t('define_behavior')} onBack={step === 1 ? goBack : () => setStep(1)} />

      <div className="flex-1 p-6 pb-24">
        {step === 1 ? (
          <div className="space-y-8 animate-in slide-in-from-right-8 fade-in duration-300">
            {/* Avatar Upload */}
            <div className="flex justify-center">
              <button className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center text-teal-500 border-2 border-dashed border-teal-300 hover:bg-teal-200 transition-colors relative overflow-hidden">
                <Camera size={32} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">{t('name_label')}</label>
                <input 
                  type="text" 
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none"
                  placeholder={t('eg_amir')}
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">{t('role_label')}</label>
                <input 
                  type="text" 
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none"
                  placeholder={t('eg_facilitator')}
                  value={role}
                  onChange={e => setRole(e.target.value)}
                />
              </div>
              
              {/* Agent Type Selector */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('agent_mode')}</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setAgentType('Assistant')}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${agentType === 'Assistant' ? 'border-teal-600 bg-teal-50' : 'border-slate-100 bg-white'}`}
                  >
                    <div className="flex items-center gap-2 mb-1 text-teal-600">
                      <Zap size={18} />
                      <span className="font-semibold text-sm">{t('assistant')}</span>
                    </div>
                    <p className="text-xs text-slate-500">{t('assistant_desc')}</p>
                  </button>

                  <button 
                    onClick={() => setAgentType('Transformative')}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${agentType === 'Transformative' ? 'border-purple-600 bg-purple-50' : 'border-slate-100 bg-white'}`}
                  >
                    <div className="flex items-center gap-2 mb-1 text-purple-600">
                      <Brain size={18} />
                      <span className="font-semibold text-sm">{t('transformative')}</span>
                    </div>
                    <p className="text-xs text-slate-500">{t('transformative_desc')}</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">{t('description_label')}</label>
                <textarea 
                  className="w-full h-24 px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none resize-none"
                  placeholder={t('desc_placeholder')}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-right-8 fade-in duration-300">
            
            {/* Autonomy Level */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{t('autonomy_level')}</h3>
                <Badge variant="brand">{autonomyLevel}</Badge>
              </div>
              
              <div className="space-y-3">
                {[
                  { 
                    id: 'Suggestion', 
                    label: t('suggestions_only'), 
                    desc: t('wait_approval'),
                    color: 'border-slate-200 hover:border-slate-300'
                  },
                  { 
                    id: 'Assisted', 
                    label: t('ai_assisted'), 
                    desc: t('act_low_risk'),
                    color: 'border-indigo-200 bg-indigo-50/50'
                  },
                  { 
                    id: 'Automated', 
                    label: t('fully_automated'), 
                    desc: t('execute_autonomously'),
                    color: 'border-emerald-200 bg-emerald-50/50'
                  }
                ].map((level) => (
                  <div 
                    key={level.id}
                    onClick={() => setAutonomyLevel(level.id as any)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${autonomyLevel === level.id ? 'border-indigo-600 ring-1 ring-indigo-600' : level.color}`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${autonomyLevel === level.id ? 'border-indigo-600' : 'border-slate-300'}`}>
                      {autonomyLevel === level.id && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{level.label}</p>
                      <p className="text-xs text-slate-500">{level.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tool Stack (Micro-tools) */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">{t('enabled_capabilities')}</h3>
              <div className="flex flex-wrap gap-2">
                {[t('sentiment_analysis'), t('fact_checking'), t('topic_extraction'), t('action_items'), t('web_search')].map(tag => (
                  <button key={tag} className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-colors flex items-center gap-1">
                    {tag === t('fact_checking') && <Shield size={12} />}
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 flex gap-2">
              <Lock size={16} className="text-amber-600 mt-0.5" />
              <p className="text-xs text-amber-800">
                <strong>{t('safety_note')}</strong> {t('safety_desc')}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 fixed bottom-0 w-full md:relative">
        <Button fullWidth onClick={() => step === 1 ? setStep(2) : goBack()}>
          {step === 1 ? (
            <span className="flex items-center gap-2">{t('next')} <ChevronRight size={18} /></span>
          ) : (
            t('create_companion_btn')
          )}
        </Button>
      </div>
    </div>
  );
}
