import React from 'react';
import { User, Settings, CreditCard, FileText, HelpCircle, LogOut, ChevronRight, X, Shield, Bell, Globe } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Avatar } from '../ui/Shared';
import { ASSETS } from '../assets';

export function ProfileView() {
  const { navigate, goBack } = useNavigation();
  const { t } = useLanguage();

  const MenuItem = ({ icon: Icon, label, onClick, destructive }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 group"
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${destructive ? 'bg-red-50 text-red-600 group-hover:bg-red-100' : 'bg-teal-50 text-teal-600 group-hover:bg-teal-100'}`}>
          <Icon size={20} />
        </div>
        <span className={`font-semibold text-base ${destructive ? 'text-red-600' : 'text-slate-900'}`}>{label}</span>
      </div>
      <ChevronRight size={20} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
    </button>
  );

  return (
    <div className="bg-slate-50 min-h-full flex flex-col relative animate-in slide-in-from-right duration-300">
      
      {/* Teal Header Background */}
      <div className="bg-gradient-to-b from-teal-800 to-teal-900 h-72 w-full absolute top-0 left-0 rounded-b-[3rem] shadow-lg z-0"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        
        {/* Nav Bar */}
        <div className="flex items-center justify-between px-6 pt-8 mb-6">
          <h1 className="text-white text-2xl font-bold tracking-tight">{t('my_profile')}</h1>
        </div>

        {/* Profile Card */}
        <div className="px-6 mb-8 flex flex-col items-center">
          <div className="relative mb-4">
<Avatar src={ASSETS.userProfile} fallback="AD" size="xl" className="w-24 h-24 bg-slate-100 text-teal-900 text-2xl border-4 border-white shadow-xl" />
             <div className="absolute bottom-1 right-1 w-7 h-7 bg-emerald-400 border-4 border-teal-900 rounded-full shadow-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
             </div>
          </div>
          <h2 className="text-white text-2xl font-bold mb-1">Ali Dayoub</h2>
          <p className="text-teal-200 font-medium text-sm mb-4">ali.dayoub@example.com</p>
          
          <div className="flex gap-3">
             <span className="px-3 py-1.5 rounded-full bg-white/10 text-[rgb(67,67,67)] text-xs font-semibold border border-white/20 backdrop-blur-md">{t('premium_member')}</span>
             <span className="px-3 py-1.5 rounded-full bg-white/10 text-[rgb(67,67,67)] text-xs font-semibold border border-white/20 backdrop-blur-md">{t('id_label')}: #8291</span>
          </div>
        </div>

        {/* Menu Section */}
        <div className="flex-1 px-4 pb-safe space-y-5">
           <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100/50 overflow-hidden">
              <MenuItem icon={User} label={t('personal_information')} onClick={() => navigate('personal-info')} />
              <MenuItem icon={FileText} label={t('my_documents')} onClick={() => navigate('documents')} />
              <MenuItem icon={Globe} label={t('language_region')} onClick={() => navigate('language-region')} />
           </div>

           <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100/50 overflow-hidden">
              <MenuItem icon={Settings} label={t('settings')} onClick={() => navigate('settings')} />
              <MenuItem icon={Shield} label={t('privacy_security')} onClick={() => navigate('privacy-security')} />
              <MenuItem icon={Bell} label={t('notifications')} onClick={() => navigate('notifications')} />
              <MenuItem icon={HelpCircle} label={t('help_support')} onClick={() => navigate('help-support')} />
           </div>

           <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100/50 overflow-hidden mb-8">
              <MenuItem icon={LogOut} label={t('log_out')} destructive />
           </div>

           <p className="text-center text-slate-400 text-[10px] font-medium pb-8 uppercase tracking-widest opacity-60">
             {t('version')} 2.1.0 • {t('build')} 402
           </p>
        </div>
      </div>
    </div>
  );
}