import { User, Brain, MessageSquare, Settings, Clock, CheckCircle, AlertCircle, Shield, Activity, Mic, Play, Pause, FileText, Search, Filter, ChevronRight, Plus, X, ChevronLeft, Lock, MoreHorizontal, Zap, Sparkles, Eye, BarChart, Smartphone, Watch, Laptop } from "lucide-react";

export type Companion = {
  id: string;
  name: string;
  role: string;
  avatar: string; // Color class or image url
  traits: string[];
  tone: string;
  description: string;
  type: 'Assistant' | 'Transformative';
  autonomyLevel: 'Suggestion' | 'Assisted' | 'Automated';
  tools: string[];
};

export type Insight = {
  id: string;
  type: 'action' | 'summary' | 'note';
  content: string;
  assignee?: string;
  confidence: number;
  speaker?: string;
  toolsUsed?: string[];
  reasoning?: string; // Chain of thought explanation
  alternatives?: string[]; // For choice ranking
};

export type Conversation = {
  id: string;
  title: string;
  date: string;
  duration: string;
  preview: string;
  companions: string[];
  insights: Insight[];
  transcript: { speaker: string; text: string; timestamp: string; privacyLabel?: string }[];
  privacyLevel: 'Private' | 'Team' | 'Public';
  dataRetention: '30 Days' | 'Indefinite' | '24 Hours';
  context?: 'Meeting' | 'Personal' | 'Brainstorm';
  source: 'mobile' | 'watch' | 'desktop';
};

export const COMPANIONS: Companion[] = [
  {
    id: 'c1',
    name: 'Amir',
    role: 'Meeting Coach',
    avatar: 'bg-blue-500',
    traits: ['Direct', 'Analytical'],
    tone: 'Professional',
    description: 'Keeps meetings on track and highlights action items.',
    type: 'Assistant',
    autonomyLevel: 'Assisted',
    tools: ['Agenda Tracker', 'Action Extractor']
  },
  {
    id: 'c2',
    name: 'Layla',
    role: 'Personal Assistant',
    avatar: 'bg-purple-500',
    traits: ['Imaginative', 'Open'],
    tone: 'Inspiring',
    description: 'Helps brainstorm ideas and expand thinking.',
    type: 'Transformative',
    autonomyLevel: 'Suggestion',
    tools: ['Idea Generator', 'Metaphor Engine']
  },
  {
    id: 'c3',
    name: 'Haris',
    role: 'Fact Checker',
    avatar: 'bg-emerald-500',
    traits: ['Skeptical', 'Precise'],
    tone: 'Neutral',
    description: 'Verifies claims and provides citations in real-time.',
    type: 'Assistant',
    autonomyLevel: 'Automated',
    tools: ['Web Search', 'Citation Manager']
  },
  {
    id: 'c4',
    name: 'Amina',
    role: 'Parenting Coach',
    avatar: 'bg-orange-400',
    traits: ['Empathetic', 'Patient'],
    tone: 'Warm',
    description: 'Offers gentle guidance for difficult conversations.',
    type: 'Transformative',
    autonomyLevel: 'Suggestion',
    tools: ['Emotion Analysis', 'Conflict Resolution']
  }
];

export const RECENT_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1',
    title: 'Product Strategy Review',
    date: 'Today, 10:00 AM',
    duration: '45m',
    preview: 'Discussed Q4 roadmap, focusing on mobile retention...',
    companions: ['c1', 'c3'],
    privacyLevel: 'Team',
    dataRetention: 'Indefinite',
    context: 'Meeting',
    source: 'desktop',
    insights: [
      { 
        id: 'i1', 
        type: 'action', 
        content: 'Update roadmap with mobile initiatives', 
        assignee: 'Alex', 
        confidence: 0.95,
        toolsUsed: ['Action Extractor', 'Voice Fingerprint'],
        reasoning: 'Alex explicitly stated "we need to update the roadmap" at 00:12.',
        alternatives: ['Create new mobile task force', 'Review mobile metrics']
      },
      { 
        id: 'i2', 
        type: 'summary', 
        content: 'Consensus reached on delaying desktop refresh.', 
        confidence: 0.88,
        toolsUsed: ['Sentiment Analysis', 'Topic Clustering'],
        reasoning: 'Multiple speakers (Alex, Sarah) agreed on "postponing" the desktop work.',
        alternatives: []
      }
    ],
    transcript: [
      { speaker: 'Alex', text: 'So we need to focus on the mobile retention numbers.', timestamp: '00:12', privacyLabel: 'Internal' },
      { speaker: 'Sarah', text: 'Agreed. The drop-off at onboarding is too high.', timestamp: '00:15', privacyLabel: 'Internal' }
    ]
  },
  {
    id: 'conv2',
    title: 'Weekly Sync',
    date: 'Yesterday',
    duration: '30m',
    preview: 'Updates on the marketing campaign launch...',
    companions: ['c1'],
    privacyLevel: 'Private',
    dataRetention: '30 Days',
    context: 'Meeting',
    source: 'mobile',
    insights: [],
    transcript: [
      { speaker: 'Ali', text: 'Alright everyone, let’s get started with the weekly sync. I know we have a lot to cover regarding the upcoming marketing campaign launch, so let’s dive right in. Nour, can you kick us off with the social media status?', timestamp: '00:00', privacyLabel: 'Internal' },
      { speaker: 'Nour', text: 'Sure, Ali. The social media assets are completely ready for approval. We’ve finalized the graphics for Instagram and LinkedIn, and the video team just sent over the final cut for the teaser trailer. I’ve uploaded everything to the shared drive for review.', timestamp: '00:45', privacyLabel: 'Internal' },
      { speaker: 'Ali', text: 'That sounds excellent. I’ll take a look this afternoon. Moving on to the email newsletter—how are we doing on that front? We need to make sure it aligns with the new messaging pillars we discussed last week.', timestamp: '01:30', privacyLabel: 'Internal' },
      { speaker: 'Nour', text: 'I am currently drafting the copy for the newsletter. I’m making sure to highlight the new features and the customer success stories as we planned. I’m aiming to have a first draft ready for your feedback by the end of the day today.', timestamp: '02:15', privacyLabel: 'Internal' },
      { speaker: 'Amir', text: 'Noted. I have recorded an action item: Review email copy by 5 PM today. Additionally, I’ve flagged the "messaging pillars" as a key topic for future consistency checks.', timestamp: '02:45', privacyLabel: 'System' }
    ]
  },
  {
    id: 'conv3',
    title: 'Quick Note',
    date: 'Yesterday',
    duration: '2m',
    preview: 'Idea for the new marketing slogan...',
    companions: ['c2'],
    privacyLevel: 'Private',
    dataRetention: '30 Days',
    context: 'Brainstorm',
    source: 'watch',
    insights: [],
    transcript: [
      { speaker: 'Ali', text: 'Idea for the slogan: "Empowering your tomorrow, today". Too cliché?', timestamp: '00:05', privacyLabel: 'Personal' },
      { speaker: 'Layla', text: 'A bit. How about "Future ready, present focused"?', timestamp: '00:25', privacyLabel: 'Personal' },
      { speaker: 'Ali', text: 'I like "Future ready". Maybe "Your future, accelerated"?', timestamp: '00:45', privacyLabel: 'Personal' },
      { speaker: 'Layla', text: 'Sounds like a car ad. What about "Accelerating your potential"?', timestamp: '01:10', privacyLabel: 'Personal' },
      { speaker: 'Ali', text: 'That works. Let\'s save "Accelerating your potential".', timestamp: '01:40', privacyLabel: 'Personal' }
    ]
  }
];
