import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DesktopLayout } from './components/common/DesktopLayout';

// Screen Imports
import { SplashScreen } from './components/screens/SplashScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { LanguageSelectScreen } from './components/screens/LanguageSelectScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { RoleSelectScreen } from './components/screens/RoleSelectScreen';
import { OfficerDashboard } from './components/screens/OfficerDashboard';
import { CitizenDashboard } from './components/screens/CitizenDashboard';
import { ResearcherDashboard } from './components/screens/ResearcherDashboard';
import { VillageExplorerScreen } from './components/screens/VillageExplorerScreen';
import { VillageProfileScreen } from './components/screens/VillageProfileScreen';
import { GisMapScreen } from './components/screens/GisMapScreen';
import { LandRecordsScreen } from './components/screens/LandRecordsScreen';
import { LandRecordDetailScreen } from './components/screens/LandRecordDetailScreen';
import { BlockchainVerificationScreen } from './components/screens/BlockchainVerificationScreen';
import { HistoryTimelineScreen } from './components/screens/HistoryTimelineScreen';
import { AnomalyCenterScreen } from './components/screens/AnomalyCenterScreen';
import { DocumentIntelligenceScreen } from './components/screens/DocumentIntelligenceScreen';
import { AiResearchAssistantScreen } from './components/screens/AiResearchAssistantScreen';
import { PolicyInnovationScreen } from './components/screens/PolicyInnovationScreen';
import { ResearchAnalyticsScreen } from './components/screens/ResearchAnalyticsScreen';
import { VillageComparisonScreen } from './components/screens/VillageComparisonScreen';
import { CitizenComplaintScreen } from './components/screens/CitizenComplaintScreen';
import { AuditLogScreen } from './components/screens/AuditLogScreen';
import { DatasetInspectionScreen } from './components/screens/DatasetInspectionScreen';
import { SurveyDimensionScreen } from './components/screens/SurveyDimensionScreen';
import { DisputeCenterScreen } from './components/screens/DisputeCenterScreen';
import { DocumentCenterScreen } from './components/screens/DocumentCenterScreen';
import { LandHistoryScreen } from './components/screens/LandHistoryScreen';
import { DataQualityScreen } from './components/screens/DataQualityScreen';
import { HelpAuthoritiesScreen } from './components/screens/HelpAuthoritiesScreen';
import { AddRecordScreen } from './components/screens/AddRecordScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { MethodologyScreen } from './components/screens/MethodologyScreen';

const MainScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      case 'language_select':
        return <LanguageSelectScreen />;
      case 'login':
        return <LoginScreen />;
      case 'role_select':
        return <RoleSelectScreen />;
      case 'officer_dashboard':
        return <OfficerDashboard />;
      case 'citizen_dashboard':
        return <CitizenDashboard />;
      case 'researcher_dashboard':
        return <ResearcherDashboard />;
      case 'village_explorer':
        return <VillageExplorerScreen />;
      case 'village_profile':
        return <VillageProfileScreen />;
      case 'gis_map':
        return <GisMapScreen />;
      case 'land_records':
        return <LandRecordsScreen />;
      case 'record_details':
        return <LandRecordDetailScreen />;
      case 'add_record':
        return <AddRecordScreen />;
      case 'survey_dimensions':
        return <SurveyDimensionScreen />;
      case 'dispute_center':
        return <DisputeCenterScreen />;
      case 'document_center':
        return <DocumentCenterScreen />;
      case 'land_history':
        return <LandHistoryScreen />;
      case 'blockchain_verification':
        return <BlockchainVerificationScreen />;
      case 'history_timeline':
        return <HistoryTimelineScreen />;
      case 'anomaly_center':
        return <AnomalyCenterScreen />;
      case 'document_intelligence':
        return <DocumentIntelligenceScreen />;
      case 'ai_research_assistant':
        return <AiResearchAssistantScreen />;
      case 'policy_lab':
        return <PolicyInnovationScreen />;
      case 'research_analytics':
        return <ResearchAnalyticsScreen />;
      case 'village_comparison':
        return <VillageComparisonScreen />;
      case 'citizen_complaint':
        return <CitizenComplaintScreen />;
      case 'audit_logs':
        return <AuditLogScreen />;
      case 'dataset_inspection':
        return <DatasetInspectionScreen />;
      case 'data_quality':
        return <DataQualityScreen />;
      case 'help_authorities':
        return <HelpAuthoritiesScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'methodology':
        return <MethodologyScreen />;
      default:
        return <OfficerDashboard />;
    }
  };

  return renderScreen();
};

export default function App() {
  return (
    <AppProvider>
      <DesktopLayout>
        <MainScreenRouter />
      </DesktopLayout>
    </AppProvider>
  );
}
