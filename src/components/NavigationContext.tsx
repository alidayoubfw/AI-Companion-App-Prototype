import { createContext, useContext } from 'react';

export type ViewName = 
  | 'home' 
  | 'recording' 
  | 'conversations' 
  | 'conversation-details' 
  | 'companions' 
  | 'companion-preview' 
  | 'companion-create'
  | 'assign-companions'
  | 'insights' 
  | 'settings'
  | 'profile'
  | 'notifications'
  | 'daily-actions'
  | 'personal-info'
  | 'documents'
  | 'language-region'
  | 'privacy-security'
  | 'help-support';

export interface NavigationContextType {
  currentView: ViewName;
  viewParams: any;
  navigate: (view: ViewName, params?: any) => void;
  goBack: () => void;
}

export const NavigationContext = createContext<NavigationContextType | null>(null);

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error("useNavigation must be used within NavigationProvider");
  return context;
}
