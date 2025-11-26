import React, { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/screens/HomeView';
import { RecordingFlow } from './components/screens/RecordingFlow';
import { ConversationList } from './components/screens/ConversationList';
import { ConversationDetails } from './components/screens/ConversationDetails';
import { CompanionLibrary } from './components/screens/CompanionLibrary';
import { CompanionPreview } from './components/screens/CompanionPreview';
import { CreateCompanion } from './components/screens/CreateCompanion';
import { InsightsView } from './components/screens/InsightsView';
import { AssignCompanions } from './components/screens/AssignCompanions';
import { SettingsView } from './components/screens/SettingsView';
import { ProfileView } from './components/screens/ProfileView';
import { DailyActionsView } from './components/screens/DailyActionsView';
import { NotificationsView } from './components/screens/NotificationsView';
import { PersonalInformationView } from './components/screens/PersonalInformationView';
import { DocumentsView } from './components/screens/DocumentsView';
import { LanguageRegionView } from './components/screens/LanguageRegionView';
import { PrivacySecurityView } from './components/screens/PrivacySecurityView';
import { HelpSupportView } from './components/screens/HelpSupportView';
import { NavigationContext, ViewName, useNavigation } from './components/NavigationContext';
import { LanguageProvider } from './components/LanguageContext';

export { useNavigation };

export default function App() {
  const [history, setHistory] = useState<{view: ViewName, params: any}[]>([{ view: 'home', params: {} }]);
  
  const current = history[history.length - 1];

  const navigate = (view: ViewName, params: any = {}) => {
    setHistory(prev => [...prev, { view, params }]);
  };

  const goBack = () => {
    setHistory(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  };

  const activeTab = ['home', 'conversations', 'companions', 'profile'].includes(current.view) 
    ? current.view as 'home' | 'conversations' | 'companions' | 'profile' 
    : 'home'; // Default fallback for tab highlighting

  // Views that should hide the bottom nav
  const hideNav = [
    'recording', 
    'companion-create', 
    'conversation-details', 
    'insights', 
    'companion-preview', 
    'assign-companions', 
    'settings', 
    'notifications',
    'personal-info',
    'documents',
    'language-region',
    'privacy-security',
    'help-support'
  ].includes(current.view);

  return (
    <LanguageProvider>
      <NavigationContext.Provider value={{ currentView: current.view, viewParams: current.params, navigate, goBack }}>
        <div className="min-h-screen bg-slate-50 flex justify-center font-sans text-slate-900">
          <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
            
            <main className={`flex-1 overflow-y-auto ${hideNav ? '' : 'pb-20'} relative`}>
              {current.view === 'home' && <HomeView />}
              {current.view === 'recording' && <RecordingFlow />}
              {current.view === 'conversations' && <ConversationList />}
              {current.view === 'conversation-details' && <ConversationDetails />}
              {current.view === 'companions' && <CompanionLibrary />}
              {current.view === 'companion-preview' && <CompanionPreview />}
              {current.view === 'companion-create' && <CreateCompanion />}
              {current.view === 'assign-companions' && <AssignCompanions />}
              {current.view === 'insights' && <InsightsView />}
              {current.view === 'settings' && <SettingsView />}
              {current.view === 'profile' && <ProfileView />}
              {current.view === 'notifications' && <NotificationsView />}
              {current.view === 'daily-actions' && <DailyActionsView />}
              {current.view === 'personal-info' && <PersonalInformationView />}
              {current.view === 'documents' && <DocumentsView />}
              {current.view === 'language-region' && <LanguageRegionView />}
              {current.view === 'privacy-security' && <PrivacySecurityView />}
              {current.view === 'help-support' && <HelpSupportView />}
            </main>

            {!hideNav && (
              <BottomNav 
                activeTab={activeTab} 
                onTabChange={(tab) => {
                  // Reset stack when switching main tabs
                  setHistory([{ view: tab, params: {} }]);
                }} 
              />
            )}
            
          </div>
        </div>
      </NavigationContext.Provider>
    </LanguageProvider>
  );
}
