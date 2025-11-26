import React from 'react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react';

export function PersonalInformationView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();

  const InfoItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
    <div className="flex items-start gap-4 p-4 border-b border-slate-100 last:border-0">
      <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center shrink-0">
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">{label}</label>
        <div className="text-slate-900 font-medium text-base">{value}</div>
      </div>
      <button className="text-teal-600 text-sm font-semibold px-3 py-1 hover:bg-teal-50 rounded-full transition-colors">
        {t('edit')}
      </button>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-full pb-24 flex flex-col">
      <Header title={t('personal_information')} onBack={goBack} />

      <div className="p-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <InfoItem icon={User} label={t('full_name')} value={t('ali_dayoub')} />
            <InfoItem icon={Mail} label={t('email_address')} value="ali.dayoub@example.com" />
            <InfoItem icon={Phone} label={t('phone_number')} value="+971 50 123 4567" />
            <InfoItem icon={MapPin} label={t('address')} value={t('address_val')} />
            <InfoItem icon={Calendar} label={t('dob')} value={t('dob_val')} />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6 px-6">
            {t('personal_info_footer')}
        </p>
      </div>
    </div>
  );
}
