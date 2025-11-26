import React, { useState } from 'react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';
import { HelpCircle, MessageCircle, Mail, ChevronDown, ChevronUp } from 'lucide-react';

export function HelpSupportView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();

  const faqs = [
    {
        q: t('faq_q1'),
        a: t('faq_a1')
    },
    {
        q: t('faq_q2'),
        a: t('faq_a2')
    },
    {
        q: t('faq_q3'),
        a: t('faq_a3')
    },
    {
        q: t('faq_q4'),
        a: t('faq_a4')
    }
  ];

  const FaqItem = ({ q, a }: { q: string, a: string }) => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <div className="border-b border-slate-100 last:border-0">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-4 px-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
                <span className="font-bold text-sm text-slate-900 pr-4">{q}</span>
                {isOpen ? <ChevronUp size={18} className="text-teal-600 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
            </button>
            {isOpen && (
                <div className="px-4 pb-4 text-sm text-slate-500 leading-relaxed font-medium animate-in slide-in-from-top-2 duration-200">
                    {a}
                </div>
            )}
        </div>
      );
  };

  return (
    <div className="bg-slate-50 min-h-full pb-24 flex flex-col">
      <Header title={t('help_support')} onBack={goBack} />

      <div className="p-4 space-y-6">
        
        {/* Contact Options */}
        <div className="grid grid-cols-2 gap-3">
            <button className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-2 hover:border-teal-200 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle size={24} />
                </div>
                <span className="font-bold text-slate-900 text-sm">{t('live_chat')}</span>
            </button>
            <button className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-2 hover:border-teal-200 hover:shadow-md transition-all group">
                 <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                </div>
                <span className="font-bold text-slate-900 text-sm">{t('email_us')}</span>
            </button>
        </div>

        {/* FAQ Section */}
        <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-2">
                <HelpCircle size={14} />
                {t('faq_title')}
            </h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {faqs.map((faq, i) => (
                    <FaqItem key={i} q={faq.q} a={faq.a} />
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}
