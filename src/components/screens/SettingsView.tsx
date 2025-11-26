import React, { useState } from 'react';
import { Bell, Lock, Eye, Database, LogOut, ChevronRight, Shield } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';

export function SettingsView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();
  const [mic, setMic] = useState(true);

  const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="mb-8">
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2">{title}</h3>
      <div className="bg-white mx-4 rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {children}
      </div>
    </div>
  );

  const Item = ({ icon: Icon, label, value, toggle }: any) => (
    <div className="flex items-center justify-between p-4 active:bg-slate-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
          <Icon size={18} />
        </div>
        <span className="text-sm font-medium text-slate-900">{label}</span>
      </div>
      {toggle ? (
        <button 
          onClick={toggle}
          className={`w-11 h-6 rounded-full transition-colors relative ${value ? 'bg-teal-600' : 'bg-slate-200'}`}
        >
          <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-0.5 transition-transform ${value ? 'left-[22px]' : 'left-0.5'}`}></div>
        </button>
      ) : (
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-sm">{value}</span>
          <ChevronRight size={18} />
        </div>
      )}
    </div>
  );

  return (
    <div className="pb-24 bg-slate-50 min-h-full">
      <Header title={t('settings')} onBack={goBack} />

      <div className="mt-6">
        <Section title={t('privacy_permissions')}>
          <Item icon={Bell} label={t('notifications')} value={true} toggle={() => {}} />
          <Item icon={Lock} label={t('microphone_access')} value={mic} toggle={() => setMic(!mic)} />
          <Item icon={Eye} label={t('transparency_mode')} value={true} toggle={() => {}} />
        </Section>

        <Section title={t('data_storage')}>
          <Item icon={Database} label={t('data_retention')} value={t('30_days')} />
          <Item icon={Shield} label={t('safe_mode')} value={true} toggle={() => {}} />
        </Section>

        <div className="px-4 mt-8">
          <button className="w-full py-3 text-red-600 font-medium bg-white border border-red-100 rounded-full hover:bg-red-50 transition-colors flex items-center justify-center gap-2 shadow-sm">
            <LogOut size={18} />
            {t('sign_out')}
          </button>
          <p className="text-center text-xs text-slate-400 mt-4">
            {t('version')} 1.0.2 • {t('build')} 2401
          </p>
        </div>
      </div>
    </div>
  );
}
