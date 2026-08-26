import { Language } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  ministryName: string;
  govOfIndia: string;
  sihCode: string;
  sihTitle: string;
  theme: string;
  motto: string;
  
  // Screen Titles & Headers
  officerDashboard: string;
  citizenDashboard: string;
  researcherDashboard: string;
  villageExplorer: string;
  villageProfile: string;
  cadastralMap: string;
  landRecords: string;
  recordDetails: string;
  mutationHistory: string;
  anomalyDetection: string;
  documentIntelligence: string;
  aiAssistant: string;
  policyLab: string;
  spatialAnalytics: string;
  villageComparison: string;
  dataCatalog: string;
  fileGrievance: string;
  auditLogs: string;
  auditTrail: string;
  settings: string;
  methodology: string;
  language: string;

  // Onboarding
  onboarding1Title: string;
  onboarding1Desc: string;
  onboarding2Title: string;
  onboarding2Desc: string;
  onboarding3Title: string;
  onboarding3Desc: string;
  getStarted: string;
  continueBtn: string;
  skipBtn: string;
  chooseLanguage: string;
  selectRole: string;
  roleDescription: string;
  
  // Roles
  citizenRole: string;
  citizenRoleDesc: string;
  officerRole: string;
  officerRoleDesc: string;
  researcherRole: string;
  researcherRoleDesc: string;
  demoModeNotice: string;
  
  // Auth
  loginTitle: string;
  loginSubtitle: string;
  mobileOrEmail: string;
  enterOtp: string;
  sendOtp: string;
  verifyAndEnter: string;
  demoLoginAs: string;
  
  // Nav
  navHome: string;
  navExplore: string;
  navRecords: string;
  navGIS: string;
  navLand: string;
  navAlerts: string;
  navAudit: string;
  navDatasets: string;
  navResearch: string;
  navPolicy: string;
  navProfile: string;
  navSettings: string;
  
  // Common UI
  searchPlaceholder: string;
  searchVillagePrompt: string;
  searchRecords: string;
  searchBtn: string;
  selectStateDistrict: string;
  landUseClassification: string;
  simulateScenario: string;
  criticalAlert: string;
  viewProfile: string;
  all: string;
  verified: string;
  pending: string;
  disputed: string;
  critical: string;
  high: string;
  medium: string;
  low: string;
  stateLabel: string;
  districtLabel: string;
  talukLabel: string;
  villageLabel: string;
  lgdCodeLabel: string;
  surveyNoLabel: string;
  areaLabel: string;
  landTypeLabel: string;
  statusLabel: string;
  lastUpdatedLabel: string;
  actionsLabel: string;
  investigate: string;
  review: string;
  viewAll: string;
  viewDetails: string;
  verifyIntegrity: string;
  reportIssue: string;
  viewHistory: string;
  viewDocuments: string;
  askAi: string;
  viewMap: string;
  runScenario: string;
  online: string;
  offline: string;
  lastSynced: string;
  
  // Trust Badges
  badgeOfficialSource: string;
  badgeIntegrityVerified: string;
  badgeAiAnalysis: string;
  badgePrototypeData: string;
  badgeModelledScenario: string;
  badgeNeedsReview: string;
  badgeIntegrityMismatch: string;
  
  // Dashboards
  greetingUser: string;
  quickActions: string;
  recentActivity: string;
  findVillage: string;
  myRecords: string;
  reportDiscrepancy: string;
  documents: string;
  trackComplaint: string;
  karnatakaPilot: string;
  villageCount: string;
  totalRecordsCount: string;
  verifiedRecordsCount: string;
  pendingRecordsCount: string;
  disputedRecordsCount: string;
  integrityAlertsCount: string;
  gisIntelligence: string;
  recentAlerts: string;
  
  // Verification
  recordVerifiedTitle: string;
  recordVerifiedSubtitle: string;
  recordTamperedTitle: string;
  recordTamperedSubtitle: string;
  integrityMatch: string;
  integrityMismatch: string;
  currentRecordHash: string;
  blockchainHash: string;
  txId: string;
  timestamp: string;
  simulateTamper: string;
  restoreOriginal: string;
  
  // AI Assistant
  aiAssistantTitle: string;
  aiAssistantSubtitle: string;
  aiPromptPlaceholder: string;
  keyFindings: string;
  evidenceSources: string;
  limitationsDisclaimer: string;
  suggestedQuestions: string;
  
  // Policy Lab
  policyLabTitle: string;
  policyLabSubtitle: string;
  policyVariable: string;
  scenarioChange: string;
  observedData: string;
  modelledImpact: string;
  potentialRisk: string;
  affectedIndicators: string;
  policyDisclaimer: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: 'BHUMI-NETRA',
    tagline: 'Trusted Digital Intelligence for Land Governance',
    ministryName: 'Ministry of Rural Development',
    govOfIndia: 'Government of India',
    sihCode: 'SIH26019',
    sihTitle: 'National Digital Platform for Research, Policy Innovation, and Evidence-Based Land Governance',
    theme: 'Blockchain & Cybersecurity',
    motto: 'Trust • Integrity • Evidence-Based Governance',

    officerDashboard: 'Officer Operations Hub',
    citizenDashboard: 'Citizen Land Services',
    researcherDashboard: 'Research & Policy Intelligence',
    villageExplorer: 'LGD Village Hierarchy Explorer',
    villageProfile: 'Village Digital Profile',
    cadastralMap: 'Cadastral GIS Map',
    landRecords: 'Land Records (RTC)',
    recordDetails: 'Land Parcel Details',
    mutationHistory: 'Mutation & Title History',
    anomalyDetection: 'Sentinel Anomaly Detection',
    documentIntelligence: 'Document Intelligence & OCR',
    aiAssistant: 'AI Research Assistant',
    policyLab: 'Policy Innovation Lab',
    spatialAnalytics: 'Spatial & Land Analytics',
    villageComparison: 'Comparative Village Analytics',
    dataCatalog: 'National Data Catalog',
    fileGrievance: 'Lodge Grievance / Discrepancy',
    auditLogs: 'Consortium Audit Ledger',
    auditTrail: 'Blockchain Audit Trail',
    settings: 'Platform Settings',
    methodology: 'SIH 2026 Methodology',
    language: 'Display Language',

    onboarding1Title: 'Explore Trusted Village Information',
    onboarding1Desc: 'Access structured village and governance information across Karnataka through an official digital infrastructure platform.',
    onboarding2Title: 'Verify Record Integrity',
    onboarding2Desc: 'Use cryptographic verification and blockchain-backed audit trails to detect unauthorized land record modifications instantly.',
    onboarding3Title: 'Turn Data Into Evidence',
    onboarding3Desc: 'Combine geospatial GIS, government datasets, and AI-assisted research to power transparent, evidence-based policy.',
    getStarted: 'Get Started',
    continueBtn: 'Continue',
    skipBtn: 'Skip',
    chooseLanguage: 'Choose Your Language',
    selectRole: 'Select Your Persona',
    roleDescription: 'Choose your governance view to access specialized workflows and verification controls.',

    citizenRole: 'Citizen',
    citizenRoleDesc: 'Access land information, verify survey records, view documents, and report discrepancies.',
    officerRole: 'Government Officer',
    officerRoleDesc: 'Manage land records, monitor cadastral GIS, review integrity alerts, and audit revenue actions.',
    researcherRole: 'Researcher / Policy Analyst',
    researcherRoleDesc: 'Explore multi-spectral datasets, simulate policy scenarios, and query AI research intelligence.',
    demoModeNotice: 'SIH 2026 Prototype Demonstration — Select role to test workflow.',

    loginTitle: 'Access BHUMI-NETRA',
    loginSubtitle: 'Secure access to National Land Governance Platform',
    mobileOrEmail: 'Mobile Number or Email',
    enterOtp: 'Enter 6-digit OTP',
    sendOtp: 'Get OTP',
    verifyAndEnter: 'Verify & Proceed',
    demoLoginAs: 'Or Instant Demo Access (SIH Evaluator)',

    navHome: 'Home',
    navExplore: 'Explore',
    navRecords: 'Records',
    navGIS: 'GIS Map',
    navLand: 'Land',
    navAlerts: 'Alerts',
    navAudit: 'Audit',
    navDatasets: 'Datasets',
    navResearch: 'AI Research',
    navPolicy: 'Policy Lab',
    navProfile: 'Profile',
    navSettings: 'Settings',

    searchPlaceholder: 'Search village, land record, survey number...',
    searchVillagePrompt: 'Search by Village Name or LGD Code...',
    searchRecords: 'Search Land Records',
    searchBtn: 'Search Record',
    selectStateDistrict: 'Select State, District & Taluk',
    landUseClassification: 'Cadastral Land Use Classification',
    simulateScenario: 'Simulate Scenario Impact',
    criticalAlert: 'Critical Discrepancy Alert',
    viewProfile: 'View Village Profile',
    all: 'All',
    verified: 'Verified',
    pending: 'Pending',
    disputed: 'Disputed',
    critical: 'Critical',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    stateLabel: 'State',
    districtLabel: 'District',
    talukLabel: 'Taluk / Sub-District',
    villageLabel: 'Village',
    lgdCodeLabel: 'LGD Code',
    surveyNoLabel: 'Survey No',
    areaLabel: 'Area',
    landTypeLabel: 'Land Type',
    statusLabel: 'Status',
    lastUpdatedLabel: 'Last Updated',
    actionsLabel: 'Actions',
    investigate: 'Investigate',
    review: 'Review',
    viewAll: 'View All',
    viewDetails: 'View Details',
    verifyIntegrity: 'Verify Integrity',
    reportIssue: 'Report Issue',
    viewHistory: 'View History',
    viewDocuments: 'View Documents',
    askAi: 'Ask AI',
    viewMap: 'View Map',
    runScenario: 'Run Simulation',
    online: 'Online (Connected)',
    offline: 'Offline (Cached Mode)',
    lastSynced: 'Last Synced',

    badgeOfficialSource: '✓ Official Source',
    badgeIntegrityVerified: '✓ Integrity Verified',
    badgeAiAnalysis: '✦ AI Analysis',
    badgePrototypeData: '⚠ Prototype Data',
    badgeModelledScenario: '⚠ Modelled Scenario',
    badgeNeedsReview: '⚠ Needs Review',
    badgeIntegrityMismatch: '⚠ Integrity Mismatch',

    greetingUser: 'Citizen Dashboard',
    quickActions: 'Quick Actions',
    recentActivity: 'Recent Activity',
    findVillage: 'Find Village',
    myRecords: 'My Records',
    reportDiscrepancy: 'Report Issue',
    documents: 'Documents',
    trackComplaint: 'Track Complaint',
    karnatakaPilot: 'Karnataka Pilot State',
    villageCount: 'Village Count',
    totalRecordsCount: 'Land Records',
    verifiedRecordsCount: 'Verified Records',
    pendingRecordsCount: 'Pending Review',
    disputedRecordsCount: 'Disputed Records',
    integrityAlertsCount: 'Integrity Alerts',
    gisIntelligence: 'GIS Intelligence & Cadastral Overlay',
    recentAlerts: 'High Priority Integrity Alerts',

    recordVerifiedTitle: 'RECORD VERIFIED',
    recordVerifiedSubtitle: 'Blockchain integrity confirmed. Hash matches canonical state registry.',
    recordTamperedTitle: 'INTEGRITY MISMATCH DETECTED',
    recordTamperedSubtitle: 'Current record hash differs from the registered blockchain audit block.',
    integrityMatch: 'INTEGRITY MATCH',
    integrityMismatch: 'INTEGRITY MISMATCH',
    currentRecordHash: 'Current Record Hash',
    blockchainHash: 'Blockchain Hash',
    txId: 'Transaction ID',
    timestamp: 'Verification Timestamp',
    simulateTamper: 'Simulate Record Tampering (Demo)',
    restoreOriginal: 'Restore Original Hash',

    aiAssistantTitle: 'AI Research Assistant',
    aiAssistantSubtitle: 'Evidence-based land governance intelligence',
    aiPromptPlaceholder: 'Ask about a village, dataset, or policy question...',
    keyFindings: 'Key Findings',
    evidenceSources: 'Referenced Evidence Sources',
    limitationsDisclaimer: 'Limitations & Governance Disclaimer',
    suggestedQuestions: 'Suggested Research Inquiries',

    policyLabTitle: 'Policy Innovation Lab',
    policyLabSubtitle: 'Simulate policy variables & spatial land dynamics',
    policyVariable: 'Policy Variable',
    scenarioChange: 'Scenario Change',
    observedData: 'Observed Baseline Data',
    modelledImpact: 'Modelled Impact (Summary)',
    potentialRisk: 'Potential Governance & Spatial Risks',
    affectedIndicators: 'Affected Indicators',
    policyDisclaimer: '⚠ Modelled Scenario — Not an Official Forecast. Generated for evidence-based policy research.',
  },

  hi: {
    appName: 'भूमि-नेत्र',
    tagline: 'विश्वसनीय डिजिटल भूमि शासन और बुद्धिमत्ता',
    ministryName: 'ग्रामीण विकास मंत्रालय',
    govOfIndia: 'भारत सरकार',
    sihCode: 'SIH26019',
    sihTitle: 'अनुसंधान, नीति नवाचार और साक्ष्य-आधारित भूमि शासन हेतु राष्ट्रीय डिजिटल मंच',
    theme: 'ब्लॉकचेन और साइबर सुरक्षा',
    motto: 'विश्वास • अखंडता • साक्ष्य-आधारित सुशासन',

    officerDashboard: 'अधिकारी परिचालन हब',
    citizenDashboard: 'नागरिक भूमि सेवाएं',
    researcherDashboard: 'अनुसंधान और नीति बुद्धिमत्ता',
    villageExplorer: 'LGD ग्राम पदानुक्रम एक्सप्लोरर',
    villageProfile: 'ग्राम डिजिटल प्रोफ़ाइल',
    cadastralMap: 'जीआईएस कैडस्ट्राल नक्शा',
    landRecords: 'भूमि अभिलेख (RTC)',
    recordDetails: 'भूमि पार्सल विवरण',
    mutationHistory: 'नामांतरण और शीर्षक इतिहास',
    anomalyDetection: 'सेंटिनल विसंगति जांच',
    documentIntelligence: 'दस्तावेज बुद्धिमत्ता और ओसीआर',
    aiAssistant: 'एआई अनुसंधान सहायक',
    policyLab: 'नीति नवाचार लैब',
    spatialAnalytics: 'स्थानिक और भूमि विश्लेषिकी',
    villageComparison: 'तुलनात्मक ग्राम विश्लेषिकी',
    dataCatalog: 'राष्ट्रीय डेटा कैटलॉग',
    fileGrievance: 'शिकायत / विसंगति दर्ज करें',
    auditLogs: 'कंसोर्टियम ऑडिट लेजर',
    auditTrail: 'ब्लॉकचेन ऑडिट ट्रेल',
    settings: 'प्लेटफ़ॉर्म सेटिंग्स',
    methodology: 'SIH 2026 कार्यप्रणाली',
    language: 'भाषा चयन',

    onboarding1Title: 'विश्वसनीय ग्राम विवरण खोजें',
    onboarding1Desc: 'कर्नाटक भर में आधिकारिक डिजिटल बुनियादी ढांचे के माध्यम से संरचित ग्राम और राजस्व जानकारी प्राप्त करें।',
    onboarding2Title: 'अभिलेख अखंडता का सत्यापन',
    onboarding2Desc: 'अनधिकृत भूमि रिकॉर्ड संशोधनों का तुरंत पता लगाने के लिए क्रिप्टोग्राफ़िक सत्यापन और ब्लॉकचेन ऑडिट का उपयोग करें।',
    onboarding3Title: 'डेटा को साक्ष्य में बदलें',
    onboarding3Desc: 'पारदर्शी नीति निर्माण के लिए भू-स्थानिक जीआईएस, सरकारी डेटासेट और एआई अनुसंधान को संयोजित करें।',
    getStarted: 'शुरू करें',
    continueBtn: 'आगे बढ़ें',
    skipBtn: 'छोड़ें',
    chooseLanguage: 'अपनी भाषा चुनें',
    selectRole: 'अपनी भूमिका चुनें',
    roleDescription: 'विशेष वर्कफ़्लो और सत्यापन नियंत्रणों तक पहुँचने के लिए अपनी भूमिका चुनें।',

    citizenRole: 'नागरिक (Citizen)',
    citizenRoleDesc: 'भूमि रिकॉर्ड देखें, सर्वेक्षण संख्या सत्यापित करें, दस्तावेज डाउनलोड करें और विसंगति दर्ज करें।',
    officerRole: 'सरकारी अधिकारी (Officer)',
    officerRoleDesc: 'राजस्व अभिलेख प्रबंधित करें, जीआईएस कैडस्ट्राल की निगरानी करें और अलर्ट की जांच करें।',
    researcherRole: 'शोधकर्ता / नीति विश्लेषक',
    researcherRoleDesc: 'डेटासेट का अन्वेषण करें, नीति परिदृश्यों का अनुकरण करें और एआई से अंतर्दृष्टि प्राप्त करें।',
    demoModeNotice: 'SIH 2026 प्रोटोटाइप प्रदर्शन — परीक्षण हेतु भूमिका चुनें।',

    loginTitle: 'भूमि-नेत्र में प्रवेश करें',
    loginSubtitle: 'राष्ट्रीय भूमि शासन मंच में सुरक्षित पहुंच',
    mobileOrEmail: 'मोबाइल नंबर या ईमेल',
    enterOtp: '6-अंकीय ओटीपी दर्ज करें',
    sendOtp: 'ओटीपी प्राप्त करें',
    verifyAndEnter: 'सत्यापित करें और आगे बढ़ें',
    demoLoginAs: 'त्वरित डेमो लॉगिन (SIH मूल्यांकनकर्ता)',

    navHome: 'होम',
    navExplore: 'खोजें',
    navRecords: 'अभिलेख',
    navGIS: 'जीआईएस नक्शा',
    navLand: 'भूमि',
    navAlerts: 'अलर्ट',
    navAudit: 'ऑडिट',
    navDatasets: 'डेटासेट',
    navResearch: 'एआई रिसर्च',
    navPolicy: 'नीति लैब',
    navProfile: 'प्रोफ़ाइल',
    navSettings: 'सेटिंग्स',

    searchPlaceholder: 'ग्राम, भूमि रिकॉर्ड, सर्वे नंबर खोजें...',
    searchVillagePrompt: 'ग्राम नाम या LGD कोड द्वारा खोजें...',
    searchRecords: 'भूमि अभिलेख खोजें',
    searchBtn: 'रिकॉर्ड खोजें',
    selectStateDistrict: 'राज्य, जिला और तालुक चुनें',
    landUseClassification: 'कैडस्ट्राल भूमि उपयोग वर्गीकरण',
    simulateScenario: 'परिदृश्य प्रभाव सिमुलेशन',
    criticalAlert: 'गंभीर विसंगति चेतावनी',
    viewProfile: 'ग्राम प्रोफ़ाइल देखें',
    all: 'सभी',
    verified: 'सत्यापित',
    pending: 'लंबित',
    disputed: 'विवादित',
    critical: 'गंभीर',
    high: 'उच्च',
    medium: 'मध्यम',
    low: 'निम्न',
    stateLabel: 'राज्य',
    districtLabel: 'जिला',
    talukLabel: 'तालुक / उप-जिला',
    villageLabel: 'ग्राम',
    lgdCodeLabel: 'LGD कोड',
    surveyNoLabel: 'सर्वेक्षण सं.',
    areaLabel: 'क्षेत्रफल',
    landTypeLabel: 'भूमि प्रकार',
    statusLabel: 'स्थिति',
    lastUpdatedLabel: 'अंतिम अद्यतन',
    actionsLabel: 'कार्रवाई',
    investigate: 'जांच करें',
    review: 'समीक्षा',
    viewAll: 'सभी देखें',
    viewDetails: 'विवरण देखें',
    verifyIntegrity: 'अखंडता सत्यापित करें',
    reportIssue: 'मुद्दा दर्ज करें',
    viewHistory: 'इतिहास देखें',
    viewDocuments: 'दस्तावेज देखें',
    askAi: 'एआई से पूछें',
    viewMap: 'नक्शा देखें',
    runScenario: 'सिमुलेशन चलाएं',
    online: 'ऑनलाइन (सक्रिय)',
    offline: 'ऑफ़लाइन (कैश मोड)',
    lastSynced: 'अंतिम सिंक',

    badgeOfficialSource: '✓ आधिकारिक स्रोत',
    badgeIntegrityVerified: '✓ अखंडता सत्यापित',
    badgeAiAnalysis: '✦ एआई विश्लेषण',
    badgePrototypeData: '⚠ प्रोटोटाइप डेटा',
    badgeModelledScenario: '⚠ मॉडल किया गया परिदृश्य',
    badgeNeedsReview: '⚠ समीक्षा आवश्यक',
    badgeIntegrityMismatch: '⚠ अखंडता बेमेल',

    greetingUser: 'नागरिक डैशबोर्ड',
    quickActions: 'त्वरित सेवाएं',
    recentActivity: 'हालिया गतिविधि',
    findVillage: 'ग्राम खोजें',
    myRecords: 'मेरे अभिलेख',
    reportDiscrepancy: 'शिकायत दर्ज करें',
    documents: 'दस्तावेज',
    trackComplaint: 'शिकायत ट्रैक करें',
    karnatakaPilot: 'कर्नाटक पायलट राज्य',
    villageCount: 'कुल ग्राम संख्या',
    totalRecordsCount: 'कुल भूमि अभिलेख',
    verifiedRecordsCount: 'सत्यापित अभिलेख',
    pendingRecordsCount: 'लंबित समीक्षा',
    disputedRecordsCount: 'विवादित अभिलेख',
    integrityAlertsCount: 'अखंडता अलर्ट',
    gisIntelligence: 'जीआईएस भू-स्थानिक मानचित्र',
    recentAlerts: 'प्राथमिकता सुरक्षा अलर्ट',

    recordVerifiedTitle: 'अभिलेख सत्यापित',
    recordVerifiedSubtitle: 'ब्लॉकचेन अखंडता की पुष्टि हुई। रिकॉर्ड हैश रजिस्ट्री से मेल खाता है।',
    recordTamperedTitle: 'अखंडता बेमेल पाया गया',
    recordTamperedSubtitle: 'वर्तमान रिकॉर्ड हैश पंजीकृत ब्लॉकचेन ऑडिट ब्लॉक से भिन्न है।',
    integrityMatch: 'अखंडता मेल (MATCH)',
    integrityMismatch: 'अखंडता बेमेल (MISMATCH)',
    currentRecordHash: 'वर्तमान रिकॉर्ड हैश',
    blockchainHash: 'ब्लॉकचेन हैश',
    txId: 'लेनदेन आईडी (TxID)',
    timestamp: 'सत्यापन समय',
    simulateTamper: 'रिकॉर्ड छेड़छाड़ सिमुलेट करें (डेमो)',
    restoreOriginal: 'मूल हैश पुनर्स्थापित करें',

    aiAssistantTitle: 'एआई अनुसंधान सहायक',
    aiAssistantSubtitle: 'साक्ष्य-आधारित भूमि शासन बुद्धिमत्ता',
    aiPromptPlaceholder: 'ग्राम, डेटासेट या नीति संबंधी प्रश्न पूछें...',
    keyFindings: 'मुख्य निष्कर्ष',
    evidenceSources: 'संदर्भित साक्ष्य स्रोत',
    limitationsDisclaimer: 'सीमाएं और कानूनी अस्वीकरण',
    suggestedQuestions: 'सुझाए गए शोध प्रश्न',

    policyLabTitle: 'नीति नवाचार लैब',
    policyLabSubtitle: 'नीति चर और स्थानिक भूमि गतिशीलता का सिमुलेशन',
    policyVariable: 'नीति चर',
    scenarioChange: 'परिदृश्य परिवर्तन',
    observedData: 'आधारभूत आंकड़े',
    modelledImpact: 'मॉडल प्रभाव सारांश',
    potentialRisk: 'संभावित प्रशासनिक व स्थानिक जोखिम',
    affectedIndicators: 'प्रभावित संकेतक',
    policyDisclaimer: '⚠ मॉडल किया गया परिदृश्य — आधिकारिक पूर्वानुमान नहीं। साक्ष्य-आधारित अनुसंधान के लिए।',
  },

  mr: {
    appName: 'भूमी-नेत्र',
    tagline: 'जमीन प्रशासनासाठी विश्वसनीय डिजिटल बुद्धिमत्ता',
    ministryName: 'ग्रामीण विकास मंत्रालय',
    govOfIndia: 'भारत सरकार',
    sihCode: 'SIH26019',
    sihTitle: 'संशोधन, धोरण नवोपक्रम आणि पुरावा-आधारित जमीन प्रशासनासाठी राष्ट्रीय डिजिटल व्यासपीठ',
    theme: 'ब्लॉकचेन आणि सायबर सुरक्षा',
    motto: 'विश्वास • अखंडता • पुरावा-आधारित सुशासन',

    officerDashboard: 'अधिकारी केंद्र',
    citizenDashboard: 'नागरिक सेवा',
    researcherDashboard: 'संशोधन व धोरण बुद्धिमत्ता',
    villageExplorer: 'गाव पदानुक्रम शोधक',
    villageProfile: 'गाव डिजिटल प्रोफाइल',
    cadastralMap: 'जीआयएस कॅडस्ट्रल नकाशा',
    landRecords: 'जमीन नोंदी (RTC)',
    recordDetails: 'जमीन पार्सल तपशील',
    mutationHistory: 'फेरफार आणि हक्क इतिहास',
    anomalyDetection: 'विसंगती तपासणी',
    documentIntelligence: 'दस्तऐवज बुद्धिमत्ता',
    aiAssistant: 'एआई संशोधन सहाय्यक',
    policyLab: 'धोरण नवोपक्रम लॅब',
    spatialAnalytics: 'स्थानिक आणि जमीन विश्लेषिकी',
    villageComparison: 'तुलनात्मक गाव विश्लेषिकी',
    dataCatalog: 'राष्ट्रीय डेटा कॅटलॉग',
    fileGrievance: 'तक्रार / विसंगती नोंदवा',
    auditLogs: 'कंसोर्टियम ऑडिट लेजर',
    auditTrail: 'ब्लॉकचेन ऑडिट ट्रेल',
    settings: 'व्यासपीठ सेटिंग्ज',
    methodology: 'SIH 2026 कार्यपद्धती',
    language: 'भाषा निवडा',

    onboarding1Title: 'विश्वसनीय गाव माहिती एक्सप्लोर करा',
    onboarding1Desc: 'कर्नाटकभरातील गावे व महसूल माहिती अधिकृत डिजिटल व्यासपीठावरून प्राप्त करा.',
    onboarding2Title: 'नोंदींची अखंडता पडताळा',
    onboarding2Desc: 'अनधिकृत बदल त्वरित शोधण्यासाठी ब्लॉकचेन ऑडिट ट्रेल व क्रिप्टोग्राफिक पडताळणी वापरा.',
    onboarding3Title: 'माहितीचे पुराव्यात रूपांतर करा',
    onboarding3Desc: 'पारदर्शक धोरणासाठी जीआयएस, शासकीय डेटासेट आणि एआय बुद्धिमत्ता एकत्रित करा.',
    getStarted: 'सुरुवात करा',
    continueBtn: 'पुढे चला',
    skipBtn: 'वगळा',
    chooseLanguage: 'आपली भाषा निवडा',
    selectRole: 'आपली भूमिका निवडा',
    roleDescription: 'विशिष्ट कार्यप्रणाली वापरण्यासाठी आपली भूमिका निवडा.',

    citizenRole: 'नागरिक (Citizen)',
    citizenRoleDesc: 'जमीन नोंदी पाहा, सर्व्हे नंबर तपासा, दस्तऐवज मिळवा आणि तक्रार नोंदवा.',
    officerRole: 'शासकीय अधिकारी (Officer)',
    officerRoleDesc: 'महसूल नोंदी व्यवस्थापित करा, जीआयएस कॅडस्ट्राल तपासा आणि अलर्टची चौकशी करा.',
    researcherRole: 'संशोधक / धोरण विश्लेषक',
    researcherRoleDesc: 'डेटासेट तपासा, धोरण मॉडेल चालवा आणि एआय सहाय्यकाकडून माहिती मिळवा.',
    demoModeNotice: 'SIH 2026 प्रोटोटाइप प्रात्यक्षिक — चाचणीसाठी भूमिका निवडा.',

    loginTitle: 'भूमी-नेत्र मध्ये प्रवेश करा',
    loginSubtitle: 'राष्ट्रीय जमीन प्रशासन व्यासपीठात सुरक्षित प्रवेश',
    mobileOrEmail: 'मोबाईल क्रमांक किंवा ईमेल',
    enterOtp: '६ अंकी ओटीपी टाका',
    sendOtp: 'ओटीपी मिळवा',
    verifyAndEnter: 'पडताळणी करा आणि पुढे जा',
    demoLoginAs: 'त्वरित डेमो प्रवेश (SIH परीक्षक)',

    navHome: 'मुख्य',
    navExplore: 'शोधा',
    navRecords: 'नोंदी',
    navGIS: 'जीआयएस नकाशा',
    navLand: 'जमीन',
    navAlerts: 'अलर्ट',
    navAudit: 'ऑडिट',
    navDatasets: 'डेटासेट',
    navResearch: 'एआय संशोधन',
    navPolicy: 'धोरण लॅब',
    navProfile: 'प्रोफाइल',
    navSettings: 'सेटिंग्ज',

    searchPlaceholder: 'गाव, जमीन नोंद, सर्व्हे नंबर शोधा...',
    searchVillagePrompt: 'गाव नाव किंवा LGD कोडने शोधा...',
    searchRecords: 'जमीन नोंदी शोधा',
    searchBtn: 'नोंद शोधा',
    selectStateDistrict: 'राज्य, जिल्हा आणि तालुका निवडा',
    landUseClassification: 'कॅडस्ट्रल जमीन वापर वर्गीकरण',
    simulateScenario: 'परिदृश्य प्रभाव सिम्युलेशन',
    criticalAlert: 'गंभीर विसंगती अलर्ट',
    viewProfile: 'गाव प्रोफाइल पाहा',
    all: 'सर्व',
    verified: 'पडताळलेले',
    pending: 'प्रलंबित',
    disputed: 'वादग्रस्त',
    critical: 'गंभीर',
    high: 'उच्च',
    medium: 'मध्यम',
    low: 'कमी',
    stateLabel: 'राज्य',
    districtLabel: 'जिल्हा',
    talukLabel: 'तालुका',
    villageLabel: 'गाव',
    lgdCodeLabel: 'LGD कोड',
    surveyNoLabel: 'सर्व्हे क्र.',
    areaLabel: 'क्षेत्रफळ',
    landTypeLabel: 'जमिनीचा प्रकार',
    statusLabel: 'स्थिती',
    lastUpdatedLabel: 'शेवटचे अद्यतन',
    actionsLabel: 'कृती',
    investigate: 'चौकशी करा',
    review: 'पुनरावलोकन',
    viewAll: 'सर्व पाहा',
    viewDetails: 'तपशील पाहा',
    verifyIntegrity: 'अखंडता पडताळा',
    reportIssue: 'तक्रार नोंदवा',
    viewHistory: 'इतिहास पाहा',
    viewDocuments: 'दस्तऐवज पाहा',
    askAi: 'एआयला विचारा',
    viewMap: 'नकाशा पाहा',
    runScenario: 'सिम्युलेशन चालवा',
    online: 'ऑनलाइन (जोडलेले)',
    offline: 'ऑफलाइन (कॅश मोड)',
    lastSynced: 'शेवटचे सिंक',

    badgeOfficialSource: '✓ अधिकृत स्रोत',
    badgeIntegrityVerified: '✓ अखंडता पडताळलेली',
    badgeAiAnalysis: '✦ एआय विश्लेषण',
    badgePrototypeData: '⚠ प्रोटोटाइप डेटा',
    badgeModelledScenario: '⚠ मॉडेल केलेले दृश्य',
    badgeNeedsReview: '⚠ पुनरावलोकन आवश्यक',
    badgeIntegrityMismatch: '⚠ अखंडता विसंगती',

    greetingUser: 'नागरिक डॅशबोर्ड',
    quickActions: 'द्रुत सेवा',
    recentActivity: 'अलीकडील घडामोडी',
    findVillage: 'गाव शोधा',
    myRecords: 'माझ्या नोंदी',
    reportDiscrepancy: 'तक्रार नोंदवा',
    documents: 'दस्तऐवज',
    trackComplaint: 'तक्रार ट्रॅक करा',
    karnatakaPilot: 'कर्नाटक पायलट राज्य',
    villageCount: 'एकूण गावे',
    totalRecordsCount: 'जमीन नोंदी',
    verifiedRecordsCount: 'पडताळलेल्या नोंदी',
    pendingRecordsCount: 'प्रलंबित नोंदी',
    disputedRecordsCount: 'वादग्रस्त नोंदी',
    integrityAlertsCount: 'अखंडता अलर्ट',
    gisIntelligence: 'जीआयएस कॅडस्ट्रल नकाशा',
    recentAlerts: 'महत्त्वाचे सुरक्षा अलर्ट',

    recordVerifiedTitle: 'नोंद पडताळली',
    recordVerifiedSubtitle: 'ब्लॉकचेन अखंडतेची पुष्टी झाली. हॅश शासकीय नोंदवहीशी जुळतो.',
    recordTamperedTitle: 'अखंडतेत तफावत आढळली',
    recordTamperedSubtitle: 'सध्याचा नोंद हॅश नोंदणीकृत ब्लॉकचेन ब्लॉकपेक्षा वेगळा आहे.',
    integrityMatch: 'अखंडता जुळणी (MATCH)',
    integrityMismatch: 'अखंडता विसंगती (MISMATCH)',
    currentRecordHash: 'सध्याचा नोंद हॅश',
    blockchainHash: 'ब्लॉकचेन हॅश',
    txId: 'व्यवहार आयडी (TxID)',
    timestamp: 'पडताळणी वेळ',
    simulateTamper: 'नोंदीत फेरफार सिम्युलेट करा (डेमो)',
    restoreOriginal: 'मूळ हॅश पूर्ववत करा',

    aiAssistantTitle: 'एआय संशोधन सहाय्यक',
    aiAssistantSubtitle: 'पुरावा-आधारित जमीन प्रशासन बुद्धिमत्ता',
    aiPromptPlaceholder: 'गाव, डेटा किंवा धोरणासंबंधी प्रश्न विचारा...',
    keyFindings: 'मुख्य निष्कर्ष',
    evidenceSources: 'वापरलेले पुरावे स्रोत',
    limitationsDisclaimer: 'मर्यादा आणि कायदेशीर सूचना',
    suggestedQuestions: 'सुचवलेले संशोधन प्रश्न',

    policyLabTitle: 'धोरण नवोपक्रम लॅब',
    policyLabSubtitle: 'धोरण बदल आणि जमीन वापराचे सिम्युलेशन',
    policyVariable: 'धोरण घटक',
    scenarioChange: 'बदल प्रमाण',
    observedData: 'मूळ निरीक्षण डेटा',
    modelledImpact: 'अपेक्षित परिणाम सारांश',
    potentialRisk: 'संभाव्य प्रशासकीय जोखीम',
    affectedIndicators: 'प्रभावित निर्देशक',
    policyDisclaimer: '⚠ मॉडेल केलेले दृश्य — अधिकृत अंदाज नाही. संशोधन हेतूसाठी.',
  },

  kn: {
    appName: 'ಭೂಮಿ-ನೇತ್ರ',
    tagline: 'ಭೂ ಆಡಳಿತಕ್ಕಾಗಿ ವಿಶ್ವಾಸಾರ್ಹ ಡಿಜಿಟಲ್ ಬುದ್ಧಿಮತ್ತೆ',
    ministryName: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ',
    govOfIndia: 'ಭಾರತ ಸರ್ಕಾರ',
    sihCode: 'SIH26019',
    sihTitle: 'ಸಂಶೋಧನೆ, ನೀತಿ ನಾವೀನ್ಯತೆ ಮತ್ತು ಸಾಕ್ಷ್ಯಾಧಾರಿತ ಭೂ ಆಡಳಿತಕ್ಕಾಗಿ ರಾಷ್ಟ್ರೀಯ ಡಿಜಿಟಲ್ ವೇದಿಕೆ',
    theme: 'ಬ್ಲಾಕ್‌ಚೈನ್ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆ',
    motto: 'ವಿಶ್ವಾಸ • ಸಮಗ್ರತೆ • ಸಾಕ್ಷ್ಯಾಧಾರಿತ ಆಡಳಿತ',

    officerDashboard: 'ಅಧಿಕಾರಿ ಕಾರ್ಯಾಚರಣೆ ಕೇಂದ್ರ',
    citizenDashboard: 'ನಾಗರಿಕ ಭೂ ಸೇವೆಗಳು',
    researcherDashboard: 'ಸಂಶೋಧನೆ ಮತ್ತು ನೀತಿ ಬುದ್ಧಿಮತ್ತೆ',
    villageExplorer: 'LGD ಗ್ರಾಮ ಕ್ರಮಾನುಗತ ಅನ್ವೇಷಕ',
    villageProfile: 'ಗ್ರಾಮ ಡಿಜಿಟಲ್ ವಿವರ',
    cadastralMap: 'ಕ್ಯಾಡಸ್ಟ್ರಲ್ ಜಿಐಎಸ್ ನಕ್ಷೆ',
    landRecords: 'ಭೂ ದಾಖಲೆಗಳು (ಆರ್‌ಟಿಸಿ)',
    recordDetails: 'ಸರ್ವೆ ನಂಬರ್ ವಿವರ',
    mutationHistory: 'ಮ್ಯುಟೇಶನ್ ಮತ್ತು ಹಕ್ಕು ಇತಿಹಾಸ',
    anomalyDetection: 'ಸೆಂಟಿನೆಲ್ ಅಸಂಗತತೆ ಪರಿಶೀಲನೆ',
    documentIntelligence: 'ದಾಖಲೆ ಬುದ್ಧಿಮತ್ತೆ ಮತ್ತು ಒಸಿಆರ್',
    aiAssistant: 'ಎಐ ಸಂಶೋಧನಾ ಸಹಾಯಕ',
    policyLab: 'ನೀತಿ ನಾವೀನ್ಯತೆ ಪ್ರಯೋಗಾಲಯ',
    spatialAnalytics: 'ಸ್ಥಳೀಯ ಮತ್ತು ಭೂ ವಿಶ್ಲೇಷಣೆ',
    villageComparison: 'ತುಲನಾತ್ಮಕ ಗ್ರಾಮ ವಿಶ್ಲೇಷಣೆ',
    dataCatalog: 'ರಾಷ್ಟ್ರೀಯ ದತ್ತಾಂಶ ಕ್ಯಾಟಲಾಗ್',
    fileGrievance: 'ದೂರು / ಆಕ್ಷೇಪಣೆ ಸಲ್ಲಿಸಿ',
    auditLogs: 'ಕನ್ಸೋರ್ಟಿಯಂ ಆಡಿಟ್ ಲೆಡ್ಜರ್',
    auditTrail: 'ಬ್ಲಾಕ್‌ಚೈನ್ ಆಡಿಟ್ ಹಾದಿ',
    settings: 'ವೇದಿಕೆ ಸೆಟ್ಟಿಂಗ್ಸ್',
    methodology: 'SIH 2026 ವಿಧಾನ',
    language: 'ಭಾಷೆ ಆಯ್ಕೆ',

    onboarding1Title: 'ವಿಶ್ವಾಸಾರ್ಹ ಗ್ರಾಮ ಮಾಹಿತಿ ಅನ್ವೇಷಿಸಿ',
    onboarding1Desc: 'ಕರ್ನಾಟಕದಾದ್ಯಂತ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ ವ್ಯವಸ್ಥಿತ ಗ್ರಾಮ ಮತ್ತು ಕಂದಾಯ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
    onboarding2Title: 'ದಾಖಲೆಗಳ ಸಮಗ್ರತೆ ಪರಿಶೀಲಿಸಿ',
    onboarding2Desc: 'ಅನಧಿಕೃತ ಬದಲಾವಣೆಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಬ್ಲಾಕ್‌ಚೈನ್ ಆಡಿಟ್ ಮತ್ತು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಪರಿಶೀಲನೆ ಬಳಸಿ.',
    onboarding3Title: 'ದತ್ತಾಂಶವನ್ನು ಸಾಕ್ಷ್ಯವಾಗಿ ಪರಿವರ್ತಿಸಿ',
    onboarding3Desc: 'ಪಾರದರ್ಶಕ ನೀತಿ ನಿರ್ಧಾರಕ್ಕಾಗಿ ಜಿಐಎಸ್ ನಕ್ಷೆಗಳು, ಸರ್ಕಾರಿ ದತ್ತಾಂಶ ಮತ್ತು ಎಐ ಸಂಶೋಧನೆಯನ್ನು ಸಂಯೋಜಿಸಿ.',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    continueBtn: 'ಮುಂದುವರಿಯಿರಿ',
    skipBtn: 'ಬಿಟ್ಟುಬಿಡಿ',
    chooseLanguage: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    selectRole: 'ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    roleDescription: 'ವಿಶೇಷ ಕಾರ್ಯಪ್ರವಾಹಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',

    citizenRole: 'ನಾಗರಿಕ (Citizen)',
    citizenRoleDesc: 'ಭೂ ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ, ಸರ್ವೆ ನಂಬರ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಆಕ್ಷೇಪಣೆ ಸಲ್ಲಿಸಿ.',
    officerRole: 'ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ (Officer)',
    officerRoleDesc: 'ಕಂದಾಯ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ, ಜಿಐಎಸ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಭದ್ರತಾ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಗಮನಿಸಿ.',
    researcherRole: 'ಸಂಶೋಧಕ / ನೀತಿ ವಿಶ್ಲೇಷಕ',
    researcherRoleDesc: 'ದತ್ತಾಂಶಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ, ನೀತಿ ಮಾದರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಎಐ ಬುದ್ಧಿಮತ್ತೆ ಬಳಸಿ.',
    demoModeNotice: 'SIH 2026 ಪ್ರೋಟೋಟೈಪ್ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ — ಪರೀಕ್ಷೆಗಾಗಿ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.',

    loginTitle: 'ಭೂಮಿ-ನೇತ್ರ ಲಾಗಿನ್',
    loginSubtitle: 'ರಾಷ್ಟ್ರೀಯ ಭೂ ಆಡಳಿತ ವೇದಿಕೆಗೆ ಸುರಕ್ಷಿತ ಪ್ರವೇಶ',
    mobileOrEmail: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್',
    enterOtp: '೬ ಅಂಕಿಯ OTP ನಮೂದಿಸಿ',
    sendOtp: 'OTP ಪಡೆಯಿರಿ',
    verifyAndEnter: 'ಪರಿಶೀಲಿಸಿ ಮುಂದುವರಿಯಿರಿ',
    demoLoginAs: 'ತಕ್ಷಣದ ಡೆಮೊ ಪ್ರವೇಶ (SIH ಮೌಲ್ಯಮಾಪಕರು)',

    navHome: 'ಮುಖಪುಟ',
    navExplore: 'ಅನ್ವೇಷಿಸಿ',
    navRecords: 'ದಾಖಲೆಗಳು',
    navGIS: 'ಜಿಐಎಸ್ ನಕ್ಷೆ',
    navLand: 'ಭೂಮಿ',
    navAlerts: 'ಎಚ್ಚರಿಕೆಗಳು',
    navAudit: 'ಆಡಿಟ್',
    navDatasets: 'ದತ್ತಾಂಶಗಳು',
    navResearch: 'ಎಐ ಸಂಶೋಧನೆ',
    navPolicy: 'ನೀತಿ ಲ್ಯಾಬ್',
    navProfile: 'ಪ್ರೊಫೈಲ್',
    navSettings: 'ಸೆಟ್ಟಿಂಗ್ಸ್',

    searchPlaceholder: 'ಗ್ರಾಮ, ಭೂ ದಾಖಲೆ, ಸರ್ವೆ ನಂಬರ್ ಹುಡುಕಿ...',
    searchVillagePrompt: 'ಗ್ರಾಮದ ಹೆಸರು ಅಥವಾ LGD ಕೋಡ್ ಮೂಲಕ ಹುಡುಕಿ...',
    searchRecords: 'ಭೂ ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಿ',
    searchBtn: 'ದಾಖಲೆ ಹುಡುಕಿ',
    selectStateDistrict: 'ರಾಜ್ಯ, ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲೂಕು ಆಯ್ಕೆಮಾಡಿ',
    landUseClassification: 'ಕ್ಯಾಡಸ್ಟ್ರಲ್ ಭೂ ಬಳಕೆಯ ವರ್ಗೀಕರಣ',
    simulateScenario: 'ಸನ್ನಿವೇಶ ಪರಿಣಾಮ ಸಿಮ್ಯುಲೇಶನ್',
    criticalAlert: 'ಗಂಭೀರ ವ್ಯತ್ಯಾಸದ ಎಚ್ಚರಿಕೆ',
    viewProfile: 'ಗ್ರಾಮದ ವಿವರ ವೀಕ್ಷಿಸಿ',
    all: 'ಎಲ್ಲಾ',
    verified: 'ದೃಢೀಕೃತ',
    pending: 'ಬಾಕಿ ಇದೆ',
    disputed: 'ವಿವಾದಿತ',
    critical: 'ಗಂಭೀರ',
    high: 'ಹೆಚ್ಚು',
    medium: 'ಮಧ್ಯಮ',
    low: 'ಕಡಿಮೆ',
    stateLabel: 'ರಾಜ್ಯ',
    districtLabel: 'ಜಿಲ್ಲೆ',
    talukLabel: 'ತಾಲೂಕು',
    villageLabel: 'ಗ್ರಾಮ',
    lgdCodeLabel: 'LGD ಕೋಡ್',
    surveyNoLabel: 'ಸರ್ವೆ ನಂ.',
    areaLabel: 'ವಿಸ್ತೀರ್ಣ',
    landTypeLabel: 'ಭೂಮಿ ವಿಧ',
    statusLabel: 'ಸ್ಥಿತಿ',
    lastUpdatedLabel: 'ಕೊನೆಯ ನವೀಕರಣ',
    actionsLabel: 'ಕ್ರಮಗಳು',
    investigate: 'ತನಿಖೆ ನಡೆಸಿ',
    review: 'ಪರಿಶೀಲನೆ',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ',
    viewDetails: 'ವಿವರ ವೀಕ್ಷಿಸಿ',
    verifyIntegrity: 'ಸಮಗ್ರತೆ ಪರಿಶೀಲಿಸಿ',
    reportIssue: 'ದೂರು ದಾಖಲಿಸಿ',
    viewHistory: 'ಇತಿಹಾಸ ನೋಡಿ',
    viewDocuments: 'ದಾಖಲೆ ವೀಕ್ಷಿಸಿ',
    askAi: 'ಎಐ ಪ್ರಶ್ನಿಸಿ',
    viewMap: 'ನಕ್ಷೆ ವೀಕ್ಷಿಸಿ',
    runScenario: 'ಸಿಮ್ಯುಲೇಶನ್ ರನ್ ಮಾಡಿ',
    online: 'ಆನ್‌ಲೈನ್ (ಸಂಪರ್ಕಿತ)',
    offline: 'ಆಫ್‌ಲೈನ್ (ಕ್ಯಾಶ್ ಮೋಡ್)',
    lastSynced: 'ಕೊನೆಯ ಸಿಂಕ್',

    badgeOfficialSource: '✓ ಅಧಿಕೃತ ಮೂಲ',
    badgeIntegrityVerified: '✓ ಸಮಗ್ರತೆ ದೃಢೀಕೃತ',
    badgeAiAnalysis: '✦ ಎಐ ವಿಶ್ಲೇಷಣೆ',
    badgePrototypeData: '⚠ ಪ್ರೋಟೋಟೈಪ್ ಡೇಟಾ',
    badgeModelledScenario: '⚠ ಮಾದರಿ ಸನ್ನಿವೇಶ',
    badgeNeedsReview: '⚠ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
    badgeIntegrityMismatch: '⚠ ಸಮಗ್ರತೆ ವ್ಯತ್ಯಾಸ',

    greetingUser: 'ನಾಗರಿಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    quickActions: 'ತ್ವರಿತ ಸೇವೆಗಳು',
    recentActivity: 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ',
    findVillage: 'ಗ್ರಾಮ ಹುಡುಕಿ',
    myRecords: 'ನನ್ನ ದಾಖಲೆಗಳು',
    reportDiscrepancy: 'ದೂರು ದಾಖಲಿಸಿ',
    documents: 'ದಾಖಲೆಗಳು',
    trackComplaint: 'ದೂರು ಪರಿಶೀಲಿಸಿ',
    karnatakaPilot: 'ಕರ್ನಾಟಕ ಪ್ರಾಯೋಗಿಕ ರಾಜ್ಯ',
    villageCount: 'ಗ್ರಾಮಗಳ ಸಂಖ್ಯೆ',
    totalRecordsCount: 'ಭೂ ದಾಖಲೆಗಳು',
    verifiedRecordsCount: 'ದೃಢೀಕೃತ ದಾಖಲೆಗಳು',
    pendingRecordsCount: 'ಪರಿಶೀಲನೆ ಬಾಕಿ',
    disputedRecordsCount: 'ವಿವಾದಿತ ದಾಖಲೆಗಳು',
    integrityAlertsCount: 'ಸಮಗ್ರತೆಯ ಎಚ್ಚರಿಕೆಗಳು',
    gisIntelligence: 'ಜಿಐಎಸ್ ಕ್ಯಾಡಸ್ಟ್ರಲ್ ನಕ್ಷೆ',
    recentAlerts: 'ಪ್ರಮುಖ ಭದ್ರತಾ ಎಚ್ಚರಿಕೆಗಳು',

    recordVerifiedTitle: 'ದಾಖಲೆ ದೃಢೀಕೃತವಾಗಿದೆ',
    recordVerifiedSubtitle: 'ಬ್ಲಾಕ್‌ಚೈನ್ ಸಮಗ್ರತೆ ದೃಢಪಟ್ಟಿದೆ. ಹ್ಯಾಶ್ ಅಧಿಕೃತ ರಿಜಿಸ್ಟ್ರಿಯೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗಿದೆ.',
    recordTamperedTitle: 'ಸಮಗ್ರತೆಯ ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದಿದೆ',
    recordTamperedSubtitle: 'ಪ್ರಸ್ತುತ ದಾಖಲೆಯ ಹ್ಯಾಶ್ ನೋಂದಾಯಿತ ಬ್ಲಾಕ್‌ಚೈನ್ ಆಡಿಟ್ ಹ್ಯಾಶ್‌ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ.',
    integrityMatch: 'ಸಮಗ್ರತೆ ಹೊಂದಾಣಿಕೆ (MATCH)',
    integrityMismatch: 'ಸಮಗ್ರತೆ ವ್ಯತ್ಯಾಸ (MISMATCH)',
    currentRecordHash: 'ಪ್ರಸ್ತುತ ದಾಖಲೆ ಹ್ಯಾಶ್',
    blockchainHash: 'ಬ್ಲಾಕ್‌ಚೈನ್ ಹ್ಯಾಶ್',
    txId: 'ವಹಿವಾಟು ಐಡಿ (TxID)',
    timestamp: 'ಪರಿಶೀಲನೆ ಸಮಯ',
    simulateTamper: 'ದಾಖಲೆ ತಿದ್ದುಪಡಿ ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಿ (ಡೆಮೊ)',
    restoreOriginal: 'ಮೂಲ ಹ್ಯಾಶ್ ಮರುಸ್ಥಾಪಿಸಿ',

    aiAssistantTitle: 'ಎಐ ಸಂಶೋಧನಾ ಸಹಾಯಕ',
    aiAssistantSubtitle: 'ಸಾಕ್ಷ್ಯಾಧಾರಿತ ಭೂ ಆಡಳಿತ ಬುದ್ಧಿಮತ್ತೆ',
    aiPromptPlaceholder: 'ಗ್ರಾಮ, ದತ್ತಾಂಶ ಅಥವಾ ನೀತಿಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ...',
    keyFindings: 'ಪ್ರಮುಖ ಅಂಶಗಳು',
    evidenceSources: 'ಉಲ್ಲೇಖಿತ ಸಾಕ್ಷ್ಯ ಮೂಲಗಳು',
    limitationsDisclaimer: 'ಮಿತಿಗಳು ಮತ್ತು ಕಾನೂನು ಸೂಚನೆ',
    suggestedQuestions: 'ಸಲಹೆ ಮಾಡಿದ ಸಂಶೋಧನಾ ಪ್ರಶ್ನೆಗಳು',

    policyLabTitle: 'ನೀತಿ ನಾವೀನ್ಯತೆ ಪ್ರಯೋಗಾಲಯ',
    policyLabSubtitle: 'ನೀತಿ ವೇರಿಯಬಲ್‌ಗಳು ಮತ್ತು ಭೂ ಬದಲಾವಣೆಗಳ ಸಿಮ್ಯುಲೇಶನ್',
    policyVariable: 'ನೀತಿ ವೇರಿಯಬಲ್',
    scenarioChange: 'ಬದಲಾವಣೆ ಪ್ರಮಾಣ',
    observedData: 'ಮೂಲ ವೀಕ್ಷಣಾ ದತ್ತಾಂಶ',
    modelledImpact: 'ಮಾದರಿ ಪರಿಣಾಮದ ಸಾರಾಂಶ',
    potentialRisk: 'ಸಂಭಾವ್ಯ ಆಡಳಿತಾತ್ಮಕ ಅಪಾಯಗಳು',
    affectedIndicators: 'ಪ್ರಭಾವಿತ ಸೂಚ್ಯಂಕಗಳು',
    policyDisclaimer: '⚠ ಮಾದರಿ ಸನ್ನಿವೇಶ — ಅಧಿಕೃತ ಮುನ್ಸೂಚನೆಯಲ್ಲ. ಸಂಶೋಧನಾ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ.',
  },
};
