import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, UserRole, ScreenId, Village, LandRecord, Complaint } from '../types';
import { translations, Translations } from '../i18n/translations';
import { mockVillages, mockLandRecords, mockComplaints } from '../data/mockData';

interface AppContextType {
  currentScreen: ScreenId;
  navigateTo: (screen: ScreenId) => void;
  goBack: () => void;
  canGoBack: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  selectedVillage: Village;
  setSelectedVillage: (village: Village) => void;
  selectedRecord: LandRecord;
  setSelectedRecord: (record: LandRecord) => void;
  selectedDistrictId: string;
  setSelectedDistrictId: (id: string) => void;
  selectedTalukId: string;
  setSelectedTalukId: (id: string) => void;
  isTamperedDemo: boolean;
  setIsTamperedDemo: (tampered: boolean) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  isDeviceFrame: boolean;
  setIsDeviceFrame: (frame: boolean) => void;
  sihTourStep: number | null;
  startSihTour: () => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
  exitTour: () => void;
  t: Translations;
  complaints: Complaint[];
  addComplaint: (complaint: Omit<Complaint, 'id' | 'submittedDate' | 'timeline'>) => void;
  getRoleDashboardScreen: () => ScreenId;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [historyStack, setHistoryStack] = useState<ScreenId[]>([]);
  const [language, setLanguage] = useState<Language>('en');
  const [role, setRole] = useState<UserRole>('officer');
  const [selectedVillage, setSelectedVillage] = useState<Village>(mockVillages[0]);
  const [selectedRecord, setSelectedRecord] = useState<LandRecord>(mockLandRecords[0]);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('572');
  const [selectedTalukId, setSelectedTalukId] = useState<string>('5492');
  const [isTamperedDemo, setIsTamperedDemo] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isDeviceFrame, setIsDeviceFrame] = useState<boolean>(true);
  const [sihTourStep, setSihTourStep] = useState<number | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);

  const t = translations[language] || translations.en;

  const getRoleDashboardScreen = (): ScreenId => {
    if (role === 'citizen') return 'citizen_dashboard';
    if (role === 'officer') return 'officer_dashboard';
    return 'researcher_dashboard';
  };

  const navigateTo = (screen: ScreenId) => {
    if (screen === currentScreen) return;
    setHistoryStack((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (historyStack.length > 0) {
      const prevScreen = historyStack[historyStack.length - 1];
      setHistoryStack((prev) => prev.slice(0, -1));
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen(getRoleDashboardScreen());
    }
  };

  const canGoBack =
    historyStack.length > 0 &&
    !['splash', 'onboarding', 'citizen_dashboard', 'officer_dashboard', 'researcher_dashboard'].includes(currentScreen);

  // SIH 16-step Presentation Tour
  const tourSequence: { step: number; screen: ScreenId; role?: UserRole; tampered?: boolean }[] = [
    { step: 1, screen: 'officer_dashboard', role: 'officer', tampered: false },
    { step: 2, screen: 'village_explorer', role: 'officer' },
    { step: 3, screen: 'village_profile', role: 'officer' },
    { step: 4, screen: 'gis_map', role: 'officer' },
    { step: 5, screen: 'land_records', role: 'officer' },
    { step: 6, screen: 'record_details', role: 'officer' },
    { step: 7, screen: 'blockchain_verification', role: 'officer', tampered: false },
    { step: 8, screen: 'blockchain_verification', role: 'officer', tampered: true },
    { step: 9, screen: 'history_timeline', role: 'officer' },
    { step: 10, screen: 'anomaly_center', role: 'officer' },
    { step: 11, screen: 'document_intelligence', role: 'officer' },
    { step: 12, screen: 'ai_research_assistant', role: 'researcher' },
    { step: 13, screen: 'research_analytics', role: 'researcher' },
    { step: 14, screen: 'village_comparison', role: 'researcher' },
    { step: 15, screen: 'policy_lab', role: 'researcher' },
    { step: 16, screen: 'citizen_dashboard', role: 'citizen' },
  ];

  const startSihTour = () => {
    setSihTourStep(1);
    setRole('officer');
    setIsTamperedDemo(false);
    setCurrentScreen('officer_dashboard');
  };

  const nextTourStep = () => {
    if (sihTourStep === null) return;
    if (sihTourStep < 16) {
      const next = sihTourStep + 1;
      setSihTourStep(next);
      const target = tourSequence[next - 1];
      if (target.role) setRole(target.role);
      if (target.tampered !== undefined) setIsTamperedDemo(target.tampered);
      setCurrentScreen(target.screen);
    } else {
      exitTour();
    }
  };

  const prevTourStep = () => {
    if (sihTourStep === null || sihTourStep <= 1) return;
    const prev = sihTourStep - 1;
    setSihTourStep(prev);
    const target = tourSequence[prev - 1];
    if (target.role) setRole(target.role);
    if (target.tampered !== undefined) setIsTamperedDemo(target.tampered);
    setCurrentScreen(target.screen);
  };

  const exitTour = () => {
    setSihTourStep(null);
  };

  const addComplaint = (newComp: Omit<Complaint, 'id' | 'submittedDate' | 'timeline'>) => {
    const id = `CMP-${Math.floor(10000 + Math.random() * 90000)}`;
    const created: Complaint = {
      ...newComp,
      id,
      submittedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      timeline: [
        {
          title: 'Complaint Submitted',
          date: 'Just now',
          description: 'Grievance ticket created with geo-tagged verification request.',
          completed: true,
        },
        {
          title: 'Assigned to Revenue Inspector',
          date: 'Pending',
          description: 'Pending allocation to Taluk revenue squad.',
          completed: false,
        },
      ],
    };
    setComplaints((prev) => [created, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        navigateTo,
        goBack,
        canGoBack,
        language,
        setLanguage,
        role,
        setRole,
        userRole: role,
        setUserRole: setRole,
        selectedVillage,
        setSelectedVillage,
        selectedRecord,
        setSelectedRecord,
        selectedDistrictId,
        setSelectedDistrictId,
        selectedTalukId,
        setSelectedTalukId,
        isTamperedDemo,
        setIsTamperedDemo,
        isOffline,
        setIsOffline,
        isDarkMode,
        setIsDarkMode,
        isDeviceFrame,
        setIsDeviceFrame,
        sihTourStep,
        startSihTour,
        nextTourStep,
        prevTourStep,
        exitTour,
        t,
        complaints,
        addComplaint,
        getRoleDashboardScreen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
