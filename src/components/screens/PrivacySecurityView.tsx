import React, { useState } from 'react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';
import { Shield, Key, Smartphone, Lock, ChevronRight, ExternalLink } from 'lucide-react';

export function PrivacySecurityView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();
  const [biometric, setBiometric] = useState(true);
  const [activity, setActivity] = useState(false);

  const ToggleItem = ({ icon: Icon, label, description, value, onToggle }: any) => (
    <div className="p-4 flex items-center justify-between border-b border-slate-100 last:border-0">
        <div className="flex items-start gap-3 pr-4">
            <div className="w-9 h-9 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={18} />
            </div>
            <div>
                <div className="font-bold text-slate-900 text-sm">{label}</div>
                <div className="text-xs text-slate-400 font-medium leading-tight mt-1">{description}</div>
            </div>
        </div>
        <button 
          onClick={onToggle}
          className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${value ? 'bg-teal-600' : 'bg-slate-200'}`}
        >
          <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-0.5 transition-transform ${value ? 'left-[22px]' : 'left-0.5'}`}></div>
        </button>
    </div>
  );

  const ActionItem = ({ icon: Icon, label, onClick }: any) => (
    <button onClick={onClick} className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 group">
         <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-50 text-slate-500 group-hover:bg-teal-50 group-hover:text-teal-600 flex items-center justify-center transition-colors">
                <Icon size={18} />
            </div>
            <span className="font-bold text-slate-900 text-sm">{label}</span>
        </div>
        <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500" />
    </button>
  );

  return (
    <div className="bg-slate-50 min-h-full pb-24 flex flex-col">
      <Header title={t('privacy_security')} onBack={goBack} />

      <div className="p-4 space-y-6">
        
        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">{t('app_security')}</h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <ToggleItem 
                    icon={Smartphone}
                    label={t('biometric_id')} 
                    description={t('biometric_desc')} 
                    value={biometric} 
                    onToggle={() => setBiometric(!biometric)} 
                />
                <ToggleItem 
                    icon={Shield}
                    label={t('activity_tracking')} 
                    description={t('activity_desc')} 
                    value={activity} 
                    onToggle={() => setActivity(!activity)} 
                />
            </div>
        </div>

        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">{t('account_access')}</h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <ActionItem icon={Key} label={t('change_password')} onClick={() => {}} />
                <ActionItem icon={Lock} label={t('two_factor')} onClick={() => {}} />
            </div>
        </div>

        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">{t('data_privacy')}</h3>
             <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                    <div>
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                            {t('privacy_policy')}
                            <ExternalLink size={12} className="text-slate-400" />
                        </div>
                        <div className="text-xs text-slate-400 font-medium mt-0.5">{t('privacy_policy_desc')}</div>
                    </div>
                </button>
                <button className="w-full p-4 flex items-center justify-between hover:bg-red-50 transition-colors text-left group border-t border-slate-100">
                    <div className="font-bold text-red-600 text-sm">{t('delete_account')}</div>
                </button>
             </div>
        </div>

      </div>
    </div>
  );
}
