import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

type Translations = {
  [key: string]: {
    en: string;
    ar: string;
  };
};

const translations: Translations = {
  // Shared / Misc
  '30_days': { en: '30 Days', ar: '30 يوماً' },
  id_label: { en: 'ID', ar: 'المعرف' },

  // HomeView
  greeting_morning: {
    en: 'Good morning',
    ar: 'صباح الخير',
  },
  greeting_afternoon: {
    en: 'Good afternoon',
    ar: 'مساء الخير',
  },
  greeting_evening: {
    en: 'Good evening',
    ar: 'مساء الخير',
  },
  welcome_back: {
    en: 'Welcome Back',
    ar: 'مرحباً بعودتك',
  },
  start_new_record: {
    en: 'Start New Record',
    ar: 'إبدأ تسجيل جديد',
  },
  tap_to_record: {
    en: 'Tap to record insights, meetings or ideas',
    ar: 'اضغط لتسجيل الأفكار أو الاجتماعات',
  },
  todays_focus: {
    en: "Today’s Focus",
    ar: 'رؤى يومية',
  },
  today: {
    en: 'Today',
    ar: 'اليوم',
  },
  strategic_insight: {
    en: 'Strategic Insight',
    ar: 'رؤية استراتيجية',
  },
  personalized: {
    en: 'Personalized',
    ar: 'مخصص',
  },
  strategic_insight_desc: {
    en: "You’ve been diving deep into strategy work lately. Here’s something I thought could help sharpen your next review.",
    ar: 'لقد تعمقت في العمل الاستراتيجي مؤخرًا. إليك شيء اعتقدت أنه قد يساعد في تحسين مراجعتك القادمة.',
  },
  quick_meeting_prep: {
    en: 'Quick Meeting Prep',
    ar: 'تحضير سريع للاجتماع',
  },
  action: {
    en: 'Action',
    ar: 'إجراء',
  },
  quick_meeting_prep_desc: {
    en: "No agenda found for your Engineering sync — want me to draft a quick one?",
    ar: 'لم يتم العثور على جدول أعمال لاجتماع الهندسة الخاص بك - هل تريد مني صياغة واحد سريع؟',
  },
  wellness_check: {
    en: 'Wellness Check',
    ar: 'فحص الصحة',
  },
  health: {
    en: 'Health',
    ar: 'صحة',
  },
  wellness_check_desc: {
    en: "You’ve been in back-to-back meetings. A small reset break can boost your focus.",
    ar: 'لقد كنت في اجتماعات متتالية. استراحة قصيرة يمكن أن تعزز تركيزك.',
  },
  // RecordingFlow
  enable_microphone: {
    en: 'Enable Microphone',
    ar: 'تفعيل الميكروفون',
  },
  mic_access_desc: {
    en: 'To capture your insights and conversations, we need access to your microphone.',
    ar: 'لالتقاط أفكارك ومحادثاتك، نحتاج إلى الوصول إلى ال����يكروفون الخاص بك.',
  },
  maybe_later: {
    en: 'Maybe Later',
    ar: 'ربما لاحقاً',
  },
  analyzing_conversation: {
    en: 'Analyzing Conversation...',
    ar: 'جاري تحليل المحادثة...',
  },
  generating_insights: {
    en: 'Generating insights and identifying speakers',
    ar: 'توليد رؤى وتحديد المتحدثين',
  },
  recording: {
    en: 'Recording',
    ar: 'تسجيل',
  },
  tap_to_unlock: {
    en: 'Tap to unlock',
    ar: 'اضغط لفك القفل',
  },
  resume: {
    en: 'Resume',
    ar: 'استئناف',
  },
  save: {
    en: 'Save',
    ar: 'حفظ',
  },
  swipe_to_lock: {
    en: 'Swipe up to lock',
    ar: 'اسحب للأعلى للقفل',
  },
  // ConversationList
  history: {
    en: 'History',
    ar: 'السجل',
  },
  search_conversations: {
    en: 'Search conversations...',
    ar: 'البحث في المحادثات...',
  },
  mobile_app: {
    en: 'Mobile App',
    ar: 'تطبيق الهاتف',
  },
  apple_watch: {
    en: 'Apple Watch',
    ar: 'ساعة آبل',
  },
  // ProfileView
  my_profile: {
    en: 'My Profile',
    ar: 'ملفي الشخصي',
  },
  premium_member: {
    en: 'Premium Member',
    ar: 'ع��و مميز',
  },
  personal_information: {
    en: 'Personal Information',
    ar: 'المعلومات الشخصية',
  },
  my_documents: {
    en: 'My Documents',
    ar: 'مستنداتي',
  },
  language_region: {
    en: 'Language & Region',
    ar: 'اللغة والمنطقة',
  },
  settings: {
    en: 'Settings',
    ar: 'الإعدادات',
  },
  privacy_security: {
    en: 'Privacy & Security',
    ar: 'الخصوصية والأمان',
  },
  notifications: {
    en: 'Notifications',
    ar: 'الإشعارات',
  },
  help_support: {
    en: 'Help & Support',
    ar: 'المساعدة والدعم',
  },
  log_out: {
    en: 'Log Out',
    ar: 'تسجيل الخروج',
  },
  version: {
    en: 'Version',
    ar: 'الإصدار',
  },
  build: {
    en: 'Build',
    ar: 'البناء',
  },
  // CompanionLibrary
  agent_library: {
    en: 'Agent Library',
    ar: 'مكتبة الوكلاء',
  },
  cat_all: {
    en: 'All',
    ar: 'الكل',
  },
  cat_assistants: {
    en: 'Assistants',
    ar: 'مساعدون',
  },
  cat_transformative: {
    en: 'Transformative',
    ar: 'تحويلي',
  },
  cat_productivity: {
    en: 'Productivity',
    ar: 'إنتاجية',
  },
  cat_creativity: {
    en: 'Creativity',
    ar: 'إبداع',
  },
  create_new_agent: {
    en: 'Create New Agent',
    ar: 'إنشاء و��يل جديد',
  },
  create_agent_desc: {
    en: 'Customize a new companion for your specific needs',
    ar: 'تخصيص ��فيق جديد لاحتياجاتك الخاصة',
  },
  // SettingsView
  privacy_permissions: {
    en: 'Privacy & Permissions',
    ar: 'الخصوصية والأذونات',
  },
  microphone_access: {
    en: 'Microphone Access',
    ar: 'الوصول للميكروفون',
  },
  transparency_mode: {
    en: 'Transparency Mode',
    ar: 'وضع الشفافية',
  },
  data_storage: {
    en: 'Data & Storage',
    ar: 'البيانات والتخزين',
  },
  data_retention: {
    en: 'Data Retention',
    ar: 'الاحتفاظ بالبيانات',
  },
  safe_mode: {
    en: 'Safe Mode',
    ar: 'الوضع الآمن',
  },
  sign_out: {
    en: 'Sign Out',
    ar: 'تسجيل الخروج',
  },
  // ConversationDetails
  view_insights: {
    en: 'View Insights',
    ar: 'عرض الرؤى',
  },
  suggested_task: {
    en: 'Suggested: Create Follow-up Task',
    ar: 'مقترح: إنشاء مهمة متابعة',
  },
  apply: {
    en: 'Apply',
    ar: 'تطبيق',
  },
  active_companions: {
    en: 'Active Companions',
    ar: 'المرافقون النشطون',
  },
  no_transcript: {
    en: 'No transcript available for this preview.',
    ar: 'لا يوجد نص متاح لهذه المعاينة.',
  },
  // AssignCompanions
  assign_agents: { en: 'Assign Agents', ar: 'تعيين وكلاء' },
  who_analyze: { en: 'Who should analyze this?', ar: 'من يجب أن يحلل هذا؟' },
  select_companions: { en: 'Select companions to generate specific insights.', ar: 'اختر مرافقين لتوليد رؤى محددة.' },
  create_companion: { en: 'Create New Companion', ar: 'إنشاء رفيق جديد' },
  generate_insights: { en: 'Generate Insights', ar: 'توليد الرؤى' },

  // CompanionPreview
  tone_style: { en: 'Tone & Style', ar: 'النبرة والأسلوب' },
  formality: { en: 'Formality', ar: 'الرسمية' },
  empathy: { en: 'Empathy', ar: 'التعاطف' },
  example_insight: { en: 'Example Insight', ar: 'مثال على الرؤية' },
  customize_it: { en: 'Customize it', ar: 'تخصيص' },
  example_quote: { en: '"I noticed you spent 15 minutes on the budget discussion. Would you like me to extract the action items for the finance team?"', ar: '"لاحظت أنك قضيت 15 دقيقة في مناقشة الميزانية. هل تريد مني استخراج عناصر العمل للفريق المالي؟"' },

  // CreateCompanion
  create_identity: { en: 'Create Identity', ar: 'إنشاء هوية' },
  define_behavior: { en: 'Define Behavior', ar: 'تحديد السلوك' },
  name_label: { en: 'Name', ar: 'الاسم' },
  role_label: { en: 'Role', ar: 'الدور' },
  eg_amir: { en: 'e.g. Amir', ar: 'مثال: أمير' },
  eg_facilitator: { en: 'e.g. Meeting Facilitator', ar: 'مثال: ميسر اجتماعات' },
  agent_mode: { en: 'Agent Mode', ar: 'وضع الوكيل' },
  assistant: { en: 'Assistant', ar: 'مساعد' },
  assistant_desc: { en: 'Quick tasks, specific actions, efficiency focused.', ar: 'مهام سريعة، إجراءات محددة، التركيز على الكفاءة.' },
  transformative: { en: 'Transformative', ar: 'تحويلي' },
  transformative_desc: { en: 'Deep analysis, creative thinking, long-form.', ar: 'تحليل عميق، تفكير إبداعي، نصوص طويلة.' },
  description_label: { en: 'Description', ar: 'الوصف' },
  desc_placeholder: { en: 'How should this companion help you?', ar: 'كيف يجب أن يساعدك هذا الرفيق؟' },
  autonomy_level: { en: 'Autonomy Level', ar: 'مستوى الاستقلالية' },
  suggestions_only: { en: 'Suggestions Only', ar: 'اقتراحات فقط' },
  wait_approval: { en: 'Wait for approval before acting.', ar: 'انتظر الموافقة قبل التصرف.' },
  ai_assisted: { en: 'AI Assisted', ar: 'بمساعدة الذكاء الاصطناعي' },
  act_low_risk: { en: 'Act on low-risk items, suggest others.', ar: 'التصرف في الأمور منخفضة المخاطر، واقتراح غيرها.' },
  fully_automated: { en: 'Fully Automated', ar: 'مؤتمت بالكامل' },
  execute_autonomously: { en: 'Execute autonomously within safe limits.', ar: 'التنفيذ بشكل مستقل ضمن حدود آمنة.' },
  enabled_capabilities: { en: 'Enabled Capabilities', ar: 'القدرات المفعلة' },
  sentiment_analysis: { en: 'Sentiment Analysis', ar: 'تحليل المشاعر' },
  fact_checking: { en: 'Fact Checking', ar: 'تدقيق الحقائق' },
  topic_extraction: { en: 'Topic Extraction', ar: 'استخراج المواضيع' },
  action_items: { en: 'Action Items', ar: 'عناصر العمل' },
  web_search: { en: 'Web Search', ar: 'بحث الويب' },
  safety_note: { en: 'Safety Note:', ar: 'ملاحظة أمان:' },
  safety_desc: { en: 'High autonomy agents require a 24-hour probation period before full access is granted.', ar: 'يتطلب الوكلاء ذوو الاستقلالية العالية فترة اختبار مدتها 24 ساعة قبل منح الوصول الكامل.' },
  next: { en: 'Next', ar: 'التالي' },
  create_companion_btn: { en: 'Create Companion', ar: 'إنشاء رفيق' },

  // DailyActionsView
  daily_actions: { en: 'Daily Actions', ar: 'الإجراءات اليومية' },
  new_action: { en: 'New Action', ar: 'إجراء جديد' },
  start_standup: { en: 'Start Daily Standup', ar: 'بدء الاجتماع اليومي' },
  brainstorm_idea: { en: 'Brainstorm Idea', ar: 'عصف ذهني لفكرة' },
  brainstorm_new_idea: { en: 'Brainstorm New Idea', ar: 'عصف ذهني لفكرة جديدة' },
  fact_check_stmt: { en: 'Fact Check Statement', ar: 'تدقيق صحة عبارة' },
  practice_conv: { en: 'Practice Difficult Conversation', ar: 'التدرب على محادثة صعبة' },
  draft_email: { en: 'Draft Email Response', ar: 'صياغة رد بريد إلكتروني' },
  summarize_doc: { en: 'Summarize Document', ar: 'تليخص مستند' },
  filter_all: { en: 'All', ar: 'الكل' },
  filter_meetings: { en: 'Meetings', ar: 'اجتماعات' },
  filter_creative: { en: 'Creative', ar: 'إبداعي' },
  filter_productivity: { en: 'Productivity', ar: 'إنتاجية' },

  // DocumentsView
  upload_document: { en: 'Upload New Document', ar: 'رفع مستند جديد' },

  // HelpSupportView
  live_chat: { en: 'Live Chat', ar: 'محادثة مباشرة' },
  email_us: { en: 'Email Us', ar: 'راسلنا' },
  faq_title: { en: 'Frequently Asked Questions', ar: 'الأسئلة الشائعة' },
  faq_q1: { en: 'How do I create a new companion?', ar: 'كيف أقوم بإنشاء رفيق جديد؟' },
  faq_a1: { en: "Go to the 'Companions' tab and tap on the 'Create New' card. You can customize their personality, voice, and expertise.", ar: "اذهب إلى تبويب 'المرافقون' واضغط على بطاقة 'إنشاء جد��د'. ي��كنك تخصيص شخصيتهم وصوتهم وخبرتهم." },
  faq_q2: { en: 'Is my voice data recorded?', ar: 'هل يتم تسجيل بيانات صوتي؟' },
  faq_a2: { en: 'Your voice data is processed locally when possible and encrypted during transmission. You can manage your data retention in Settings.', ar: 'يتم معالجة بيانات صوتك محلياً عندما يكون ذلك ممكناً وتشفيرها أثناء النقل. يمكنك إدارة الاحتفاظ ببياناتك في الإعدادات.' },
  faq_q3: { en: 'Can I export my conversation history?', ar: 'هل يمكنني تصدير سجل محادثاتي؟' },
  faq_a3: { en: 'Yes, you can export transcripts from the conversation details page in PDF or text format.', ar: 'نعم، يمكنك تصدير النصوص من صفحة تفاصيل المحادثة بصيغة PDF أو نص.' },
  faq_q4: { en: 'How do I reset my password?', ar: 'كيف أعيد تعيين كلمة المرور الخاصة بي؟' },
  faq_a4: { en: "Go to Privacy & Security settings and select 'Change Password'. Follow the prompts to verify your identity.", ar: "اذهب إلى إعدادات الخصوصية والأمان واختر 'تغيير كلمة المرور'. اتبع التعليمات للتحقق من هويتك." },

  // InsightsView
  insights_title: { en: 'Insights', ar: 'الرؤى' },
  tab_summary: { en: 'Summary', ar: 'الملخص' },
  tab_actions: { en: 'Actions', ar: 'الإجراءات' },
  tab_speakers: { en: 'Speakers', ar: 'المتحدثون' },
  tab_transparency: { en: 'Why?', ar: 'لماذا؟' },
  key_takeaway: { en: 'Key Takeaway', ar: 'النتيجة الرئيسية' },
  key_takeaway_text: { en: 'The team agreed to prioritize mobile retention initiatives for Q4. Desktop refresh is postponed until next quarter.', ar: 'وافق الفريق على إعطاء الأولوية لمبادرات الاحتفاظ بالهاتف المحمول للربع الرابع. تم تأجيل تحديث سطح المكتب حتى الربع القادم.' },
  companion_perspectives: { en: 'Companion Perspectives', ar: 'وجهات نظر المرافقين' },
  just_now: { en: 'Just now', ar: 'الآن' },
  fact_checker: { en: 'Fact Checker', ar: 'مدقق حقائق' },
  suggested_next_steps: { en: 'Suggested Next Steps', ar: 'الخطوات التالية المقترحة' },
  create_jira: { en: 'Create Jira Ticket', ar: 'إنشاء تذكرة Jira' },
  mobile_task_force: { en: '"Mobile Retention Task Force"', ar: '"فريق عمل الاحتفاظ بالهاتف المحمول"' },
  why: { en: 'Why?', ar: 'لماذا؟' },
  high_priority: { en: 'High Priority', ar: 'أولوية عالية' },
  ai_confidence_high: { en: 'AI Confidence: High', ar: 'ثقة الذ��اء الاصطناعي: عالية' },
  confidence_desc: { en: 'This summary was generated using a Chain of Thought process with 98% transcript accuracy.', ar: 'تم إنشاء هذا الملخص باستخدام عملية سلسلة الأفكار بدقة نص 98%.' },
  data_privacy_retention: { en: 'Data Privacy & Retention', ar: 'خصوصية البيانات والاحتفاظ بها' },
  visibility: { en: 'Visibility', ar: 'الرؤية' },
  retention: { en: 'Retention', ar: 'الاحتفاظ' },
  processed_on_device: { en: 'Processed on-device. Cloud diarization used.', ar: 'تمت المعالجة على الجهاز. تم استخدام تقسيم المتحدثين السحابي.' },
  reasoning_trace: { en: 'Reasoning Trace', ar: 'تتبع الاستدلال' },
  input_label: { en: 'Input', ar: 'الإدخال' },
  tool_label: { en: 'Tool', ar: 'الأداة' },
  amir_perspective: { en: 'The discussion on "mobile drop-off" took 15 minutes. Consider scheduling a dedicated deep-dive session.', ar: 'استغرقت مناقشة "انقطاع الهاتف المحمول" 15 دقيقة. فكر في جدولة جلسة تعمق مخصصة.' },
  haris_perspective: { en: 'Alex mentioned "40% drop-off". Verified against analytics: actual drop-off is 38.5% as of yesterday.', ar: 'ذكر أليكس "انخفاض بنسبة 40%". تم التحقق من التحليلات: الانخفاض الفعلي هو 38.5% اعتبارًا من الأمس.' },

  // LanguageRegionView
  app_language: { en: 'App Language', ar: 'لغة التطبيق' },
  english: { en: 'English', ar: 'الإنجليزية' },
  arabic: { en: 'Arabic', ar: 'العربية' },
  default_label: { en: 'Default', ar: 'الافتراضي' },
  region_format: { en: 'Region Format', ar: 'تنسيق المنطقة' },
  uae: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
  usa: { en: 'United States', ar: 'الولايات المتحدة' },
  uk: { en: 'United Kingdom', ar: 'المملكة المتحدة' },

  // NotificationsView
  recent: { en: 'Recent', ar: 'حديث' },
  mark_all_read: { en: 'Mark all as read', ar: 'تعيين الكل كمقروء' },
  daily_insight_ready: { en: 'Daily Insight Ready', ar: 'الرؤية اليومية جاهزة' },
  daily_insight_desc: { en: 'Your morning analysis is available for review. Check out what your companions have prepared for you today.', ar: 'تحليلك الصباحي متاح للمراجعة. تحقق مما أعده مرافقوك لك اليوم.' },
  time_2_min: { en: '2 min ago', ar: 'منذ دقيقتين' },
  voice_note_synced: { en: 'Voice Note Synced', ar: 'تمت مزامنة الملاحظة الصوتية' },
  voice_note_desc: { en: 'New recording from Apple Watch processed. It has been added to your conversations.', ar: 'تمت معالجة تسجيل جديد من ساعة آبل. تمت إضافته إ��ى محادثاتك.' },
  time_5_min: { en: '5 min ago', ar: 'منذ 5 دقائق' },
  upcoming_meeting: { en: 'Upcoming Meeting', ar: 'اجتماع قادم' },
  upcoming_meeting_desc: { en: '"Product Strategy" starts in 15 minutes. Review the agenda and prepare your notes.', ar: '"استراتيجية المنتج" تبدأ خلال 15 دقيقة. راجع جدول الأعمال وحضر ملاحظاتك.' },
  time_10_min: { en: '10 min ago', ar: 'منذ 10 دقائق' },
  no_notifications: { en: 'No more notifications', ar: 'لا توجد إشعارات أخرى' },

  // PersonalInformationView
  full_name: { en: 'Full Name', ar: 'الاسم الكامل' },
  ali_dayoub: { en: 'Ali Dayoub', ar: 'علي ديوب' },
  email_address: { en: 'Email Address', ar: 'عنوان البريد الإلكتروني' },
  phone_number: { en: 'Phone Number', ar: 'رقم الهاتف' },
  address: { en: 'Address', ar: 'العنوان' },
  address_val: { en: 'Al Maryah Island, Abu Dhabi, UAE', ar: 'جزيرة المارية، أبوظبي، الإمارات' },
  dob: { en: 'Date of Birth', ar: 'تاريخ الميلاد' },
  dob_val: { en: '15 September 1985', ar: '15 سبتمبر 1985' },
  edit: { en: 'Edit', ar: 'تعديل' },
  personal_info_footer: { en: 'Your personal information is encrypted and securely stored.', ar: 'معلوماتك الشخصية مشفرة ومخزنة بشكل آمن.' },

  // PrivacySecurityView
  app_security: { en: 'App Security', ar: 'أمان التطبيق' },
  biometric_id: { en: 'Biometric ID', ar: 'المعرف البيومتري' },
  biometric_desc: { en: 'Use FaceID to unlock the app', ar: 'استخدم FaceID لفتح التطبيق' },
  activity_tracking: { en: 'Activity Tracking', ar: 'تتبع النشاط' },
  activity_desc: { en: 'Allow personalization based on usage', ar: 'السماح بالتخصيص بناءً على الاستخدام' },
  account_access: { en: 'Account Access', ar: 'الوصول للحساب' },
  change_password: { en: 'Change Password', ar: 'تغيير كلمة المرور' },
  two_factor: { en: 'Two-Factor Authentication', ar: 'المصادقة الثنائية' },
  data_privacy: { en: 'Data & Privacy', ar: 'البيانات والخصوصية' },
  privacy_policy: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  privacy_policy_desc: { en: 'Read our data protection policy', ar: 'اقرأ سياسة حماية البيانات الخاصة بنا' },
  delete_account: { en: 'Delete Account', ar: 'حذف الحساب' },

  // HomeView
  secure: { en: 'Secure', ar: 'آمن' },
  view_all_actions: { en: 'View All Actions', ar: 'عرض كل ال��جراءات' },
  all_records: { en: 'All Records', ar: 'كل السجلات' },
  view_all: { en: 'View All', ar: 'عرض الكل' },
  meeting: { en: 'Meeting', ar: 'اجتماع' },
  creative: { en: 'Creative', ar: 'إبداعي' },

  // Conversation Data
  conv_title_conv1: { en: 'Product Strategy Review', ar: 'مراجعة استراتيجية المنتج' },
  conv_preview_conv1: { en: 'Discussed Q4 roadmap, focusing on mobile retention...', ar: 'تمت مناقشة خارطة طريق الربع الرابع، مع التركيز على الاحتفاظ بالهاتف المحمول...' },
  conv_title_conv2: { en: 'Weekly Sync', ar: 'المزامنة الأسبوعية' },
  conv_preview_conv2: { en: 'Updates on the marketing campaign launch...', ar: 'تحديثات حول إطلاق الحملة التسويقية...' },
  conv_title_conv3: { en: 'Quick Note', ar: 'ملاحظة سريعة' },
  conv_preview_conv3: { en: 'Idea for the new marketing slogan...', ar: 'فكرة للشعار التسويقي الجديد...' },
  
  // Companions Data Translations
  role_c1: { en: 'Meeting Coach', ar: 'مدرب اجتماعات' },
  desc_c1: { en: 'Keeps meetings on track and highlights action items.', ar: 'يحافظ على مسار الاجتماعات ويسلط الضوء عل�� عناصر العمل.' },
  role_c2: { en: 'Personal Assistant', ar: 'مساعد شخصي' },
  desc_c2: { en: 'Helps brainstorm ideas and expand thinking.', ar: 'يساعد في العصف الذهني للأفكار وتوسيع التفكير.' },
  role_c3: { en: 'Fact Checker', ar: 'مدقق حقائق' },
  desc_c3: { en: 'Verifies claims and provides citations in real-time.', ar: 'يتحقق من الادعاءات ويوفر الاستشهادات في الوقت الفعلي.' },
  role_c4: { en: 'Parenting Coach', ar: 'مدرب تربوي' },
  desc_c4: { en: 'Offers gentle guidance for difficult conversations.', ar: 'يقدم توجيهًا لطيفًا للمحادثات الصعبة.' },
  
  // Traits
  trait_Direct: { en: 'Direct', ar: 'مباشر' },
  trait_Analytical: { en: 'Analytical', ar: 'تحليلي' },
  trait_Imaginative: { en: 'Imaginative', ar: 'خيالي' },
  trait_Open: { en: 'Open', ar: 'منفتح' },
  trait_Skeptical: { en: 'Skeptical', ar: 'مشكك' },
  trait_Precise: { en: 'Precise', ar: 'دقيق' },
  trait_Empathetic: { en: 'Empathetic', ar: 'متعاطف' },
  trait_Patient: { en: 'Patient', ar: 'صبور' },

  // BottomNav
  nav_home: {
    en: 'Home',
    ar: 'الرئيسية',
  },
  nav_conversations: {
    en: 'Chat',
    ar: 'محادثة',
  },
  nav_companions: {
    en: 'Companions',
    ar: 'المرافقون',
  },
  nav_profile: {
    en: 'Profile',
    ar: 'الملف الشخصي',
  }
};

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('en');
  const [direction, setDirection] = useState<Direction>('ltr');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    setDirection(dir);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return translation[language];
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
