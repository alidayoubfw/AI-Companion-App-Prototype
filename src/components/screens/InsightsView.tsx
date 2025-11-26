import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle, HelpCircle, Info, Share2, Star, Shield, ThumbsUp, ThumbsDown, Zap, Activity } from 'lucide-react';
import { useNavigation } from '../../App';
import { useLanguage } from '../LanguageContext';
import { Header, Card, Badge, Avatar, ConfidenceBadge, PrivacyLabel } from '../ui/Shared';
import { RECENT_CONVERSATIONS, COMPANIONS } from '../data';
import { COMPANION_IMAGES } from '../CompanionAssets';

const TAB_CLASSES = (active: boolean) => 
  `flex-1 pb-3 text-base font-medium border-b-2 transition-colors ${
    active ? 'border-teal-600 text-teal-600' : 'border-transparent text-slate-500'
  }`;

export function InsightsView() {
  const { goBack, viewParams } = useNavigation();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'summary' | 'actions' | 'speakers' | 'transparency'>('summary');
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});

  // Mock data or use existing
  const conversation = RECENT_CONVERSATIONS[0];
  
  const speakerData = [
    { name: 'Alex', value: 45, color: '#0d9488' },
    { name: 'Sarah', value: 35, color: '#2dd4bf' },
    { name: 'Marcus', value: 20, color: '#99f6e4' },
  ];

  const handleFeedback = (id: string, type: 'up' | 'down') => {
    setFeedback(prev => ({ ...prev, [id]: type }));
  };

  return (
    <div className="bg-slate-50 min-h-full pb-24">
      <Header 
        title={t('insights_title')} 
        onBack={goBack} 
        rightAction={<Share2 size={20} className="text-slate-600" />} 
      />

      {/* Tabs */}
      <div className="bg-white px-4 pt-2 border-b border-slate-100 sticky top-14 z-30">
        <div className="flex">
          <button onClick={() => setActiveTab('summary')} className={TAB_CLASSES(activeTab === 'summary')}>{t('tab_summary')}</button>
          <button onClick={() => setActiveTab('actions')} className={TAB_CLASSES(activeTab === 'actions')}>{t('tab_actions')}</button>
          <button onClick={() => setActiveTab('speakers')} className={TAB_CLASSES(activeTab === 'speakers')}>{t('tab_speakers')}</button>
          <button onClick={() => setActiveTab('transparency')} className={TAB_CLASSES(activeTab === 'transparency')}>{t('tab_transparency')}</button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* SUMMARY TAB */}
        {activeTab === 'summary' && (
          <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
            <Card className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white border-none shadow-teal-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-20">
                <Star size={100} />
              </div>
              <div className="flex items-start gap-3 mb-2 relative z-10">
                <Star size={20} className="text-yellow-300 fill-yellow-300" />
                <h2 className="font-semibold text-xl">{t('key_takeaway')}</h2>
              </div>
              <p className="text-teal-50 leading-relaxed text-lg relative z-10">
                {t('key_takeaway_text')}
              </p>
              <div className="mt-4 flex items-center gap-2 relative z-10">
                <ConfidenceBadge score={0.88} />
                <div className="flex gap-1 ml-auto">
                   <button onClick={() => handleFeedback('summary', 'up')} className={`p-1 rounded-full hover:bg-white/20 ${feedback['summary'] === 'up' ? 'bg-white/20' : ''}`}><ThumbsUp size={16} /></button>
                   <button onClick={() => handleFeedback('summary', 'down')} className={`p-1 rounded-full hover:bg-white/20 ${feedback['summary'] === 'down' ? 'bg-white/20' : ''}`}><ThumbsDown size={16} /></button>
                </div>
              </div>
            </Card>

            <h3 className="text-base font-semibold text-slate-500 uppercase tracking-wider mt-6 mb-2">{t('companion_perspectives')}</h3>
            
            {(() => {
              const amir = COMPANIONS.find(c => c.id === 'c1');
              const haris = COMPANIONS.find(c => c.id === 'c3');
              
              return (
                <>
                  <Card className="border-l-4 border-l-blue-500">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar src={COMPANION_IMAGES['c1']} fallback={amir?.name} size="sm" className="w-8 h-8 text-xs" />
                        <span className="font-semibold text-slate-900">{amir?.name}</span>
                        <Badge variant="brand">{t('assistant')}</Badge>
                      </div>
                      <span className="text-sm text-slate-400">{t('just_now')}</span>
                    </div>
                    <p className="text-slate-800 text-base pl-10">
                      {t('amir_perspective')}
                    </p>
                  </Card>

                  <Card className="border-l-4 border-l-emerald-500">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar src={COMPANION_IMAGES['c3']} fallback={haris?.name} size="sm" className="w-8 h-8 text-xs" />
                        <span className="font-semibold text-slate-900">{haris?.name}</span>
                        <Badge variant="success">{t('fully_automated')}</Badge>
                      </div>
                    </div>
                    <p className="text-slate-800 text-base pl-10">
                      {t('haris_perspective')}
                    </p>
                    <div className="pl-10 mt-2 flex items-center gap-2">
                      <Badge variant="neutral" className="text-[10px] flex items-center gap-1"><Zap size={10} /> {t('fact_checker')}</Badge>
                    </div>
                  </Card>
                </>
              );
            })()}

            {/* Likely Next Actions */}
            <h3 className="text-base font-semibold text-slate-500 uppercase tracking-wider mt-6 mb-2">{t('suggested_next_steps')}</h3>
            <div className="grid grid-cols-1 gap-2">
              <button className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-teal-300 hover:bg-teal-50 transition-all text-left">
                 <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                   <CheckCircle size={20} />
                 </div>
                 <div>
                   <span className="block font-medium text-slate-900">{t('create_jira')}</span>
                   <span className="text-xs text-slate-500">{t('mobile_task_force')}</span>
                 </div>
              </button>
            </div>
          </div>
        )}

        {/* ACTIONS TAB */}
        {activeTab === 'actions' && (
          <div className="space-y-3 animate-in slide-in-from-right-4 fade-in duration-300">
            {conversation.insights.filter(i => i.type === 'action').map(item => (
              <Card key={item.id} className="flex flex-col gap-2">
                <div className="flex items-start gap-3">
                  <button className="mt-1 text-slate-300 hover:text-teal-600 transition-colors">
                    <CheckCircle size={20} />
                  </button>
                  <div className="flex-1">
                    <p className="text-slate-900 text-base font-medium mb-1">{item.content}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="neutral">{t('high_priority')}</Badge>
                      {item.assignee && (
                        <div className="flex items-center gap-1 text-sm text-slate-500">
                          <Avatar fallback={item.assignee} size="sm" className="w-5 h-5 text-xs" />
                          <span>{item.assignee}</span>
                        </div>
                      )}
                      {item.confidence && <ConfidenceBadge score={item.confidence} />}
                    </div>
                  </div>
                </div>
                
                {/* Micro-tool explanation */}
                <div className="bg-slate-50 rounded-lg p-2 text-xs text-slate-500 flex items-start gap-2 ml-8">
                  <Zap size={12} className="mt-0.5 shrink-0 text-amber-500" />
                  <span>
                    <strong>{t('why')}</strong> {item.reasoning || 'Extracted from speaker intent.'}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* SPEAKERS TAB */}
        {activeTab === 'speakers' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
            <Card className="p-6 flex flex-col items-center">
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={speakerData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {speakerData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full grid grid-cols-3 gap-2 mt-4 text-center">
                {speakerData.map(speaker => (
                  <div key={speaker.name} className="flex flex-col items-center">
                    <div className="text-2xl font-bold text-slate-900">{speaker.value}%</div>
                    <div className="text-sm text-slate-500 flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: speaker.color}}></div>
                      {speaker.name}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* TRANSPARENCY TAB */}
        {activeTab === 'transparency' && (
          <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
              <Info className="text-blue-600 shrink-0" size={24} />
              <div className="space-y-1">
                <p className="text-base font-semibold text-blue-900">{t('ai_confidence_high')}</p>
                <p className="text-sm text-blue-800">
                  {t('confidence_desc')}
                </p>
              </div>
            </div>

            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Shield size={18} className="text-emerald-500" />
                <h3 className="font-semibold text-base">{t('data_privacy_retention')}</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">{t('visibility')}</span>
                  <PrivacyLabel level={conversation.privacyLevel} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                   <span className="text-slate-500">{t('retention')}</span>
                   <span className="text-slate-900 font-medium">{conversation.dataRetention}</span>
                </div>
                <p className="text-sm text-slate-400 pt-2">
                  {t('processed_on_device')}
                </p>
              </div>
            </Card>

            <h3 className="text-base font-semibold text-slate-900 mt-4">{t('reasoning_trace')}</h3>
            <div className="space-y-2">
               {conversation.insights.map(insight => (
                 <Card key={insight.id} className="border-l-4 border-l-teal-500">
                    <p className="text-sm font-medium text-slate-900 mb-1">"{insight.content}"</p>
                    <div className="text-xs text-slate-500 font-mono bg-slate-50 p-2 rounded">
                      {t('input_label')}: "{insight.reasoning}"
                      <br/>
                      {t('tool_label')}: {insight.toolsUsed?.join(', ')}
                    </div>
                 </Card>
               ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
