import React from 'react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header } from '../ui/Shared';
import { FileText, Download, Eye, MoreVertical, File } from 'lucide-react';

export function DocumentsView() {
  const { goBack } = useNavigation();
  const { t } = useLanguage();

  const documents = [
    { id: 1, name: "Employment_Contract.pdf", date: "22 Nov 2024", size: "2.4 MB" },
    { id: 2, name: "Emirates_ID_Copy.jpg", date: "15 Oct 2024", size: "1.1 MB" },
    { id: 3, name: "Visa_Document.pdf", date: "10 Sep 2024", size: "1.8 MB" },
    { id: 4, name: "Insurance_Policy.pdf", date: "05 Aug 2024", size: "3.2 MB" },
  ];

  return (
    <div className="bg-slate-50 min-h-full pb-24 flex flex-col">
      <Header title={t('my_documents')} onBack={goBack} />

      <div className="p-4">
        <div className="flex flex-col gap-3">
            {documents.map(doc => (
                <div key={doc.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                            <FileText size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-sm mb-0.5">{doc.name}</h3>
                            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                                <span>{doc.date}</span>
                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                <span>{doc.size}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-1">
                        <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-teal-600 rounded-full transition-colors">
                            <Eye size={18} />
                        </button>
                         <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-teal-600 rounded-full transition-colors">
                            <Download size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>

        <button className="w-full mt-6 py-4 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center gap-2 text-slate-500 font-semibold hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-all">
            <File size={20} />
            {t('upload_document')}
        </button>
      </div>
    </div>
  );
}
