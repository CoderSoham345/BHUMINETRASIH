export type Language = 'en' | 'hi' | 'mr' | 'kn';

export type UserRole = 'citizen' | 'officer' | 'researcher';

export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'language_select'
  | 'login'
  | 'role_select'
  | 'citizen_dashboard'
  | 'officer_dashboard'
  | 'researcher_dashboard'
  | 'village_explorer'
  | 'village_profile'
  | 'gis_map'
  | 'land_records'
  | 'record_details'
  | 'add_record'
  | 'survey_dimensions'
  | 'dispute_center'
  | 'document_center'
  | 'land_history'
  | 'blockchain_verification'
  | 'history_timeline'
  | 'anomaly_center'
  | 'document_intelligence'
  | 'ai_research_assistant'
  | 'policy_lab'
  | 'policy_innovation'
  | 'research_analytics'
  | 'village_comparison'
  | 'citizen_complaint'
  | 'audit_log'
  | 'audit_logs'
  | 'dataset_inspection'
  | 'acquisition_intelligence'
  | 'data_quality'
  | 'dataset_versions'
  | 'help_authorities'
  | 'settings'
  | 'methodology';

export type TrustStatus =
  | 'official_source'
  | 'integrity_verified'
  | 'ai_analysis'
  | 'prototype_data'
  | 'modelled_scenario'
  | 'needs_review'
  | 'integrity_mismatch';

export interface Village {
  id: string;
  name: string;
  nameHi?: string;
  nameMr?: string;
  nameKn?: string;
  lgdCode: string;
  subDistrictCode: string;
  taluk: string;
  districtCode: string;
  district: string;
  stateCode: string;
  state: string;
  totalRecords: number;
  verifiedRecords: number;
  disputedRecords: number;
  alertCount: number;
  areaSqKm: number;
  totalAreaHectares?: number;
  coordinates: { lat: number; lng: number };
  lastUpdated: string;
  landUse: {
    agriculturePercent: number;
    residentialPercent: number;
    waterBodiesPercent: number;
    forestOrCommonsPercent: number;
    infrastructurePercent: number;
  };
  landUseBreakdown?: {
    agriculture: number;
    residential: number;
    commercial: number;
    waterBodies: number;
    forestOrCommons: number;
    infrastructure: number;
  };
  keyOfficers: {
    tahsildar: string;
    villageAccountant: string;
    revenueInspector: string;
  };
}

export interface LandRecord {
  id: string;
  surveyNo: string;
  surveyNumber?: string;
  subDivision?: string;
  villageId: string;
  villageName: string;
  taluk: string;
  district: string;
  state: string;
  areaHa: number;
  areaAcres: number;
  areaHectares?: number;
  landType: 'Agricultural' | 'Residential' | 'Commercial' | 'Government/Forest' | 'Water Body';
  landUse: 'Irrigated' | 'Dry Agricultural' | 'Residential Layout' | 'Commercial' | 'Public Utility';
  classification?: string;
  status: 'verified' | 'pending' | 'disputed' | 'Verified' | 'Disputed' | 'Pending';
  lastUpdated: string;
  updatedBy: string;
  currentHash: string;
  blockchainHash: string;
  txId: string;
  timestamp: string;
  isTampered?: boolean;
  ownerMasked: string;
  ownerName?: string;
  soilClassification?: string;
  annualTax: string;
  disputeNotes?: string;
  verificationStatus?: string;
  acquisitionStatus?: string;
  coordinates?: { lat: number; lng: number };
}

export interface BlockchainEvent {
  id: string;
  date: string;
  timestamp?: string;
  action: string;
  authority: string;
  validator?: string;
  hash: string;
  prevHash?: string;
  blockNumber?: string;
  txId: string;
  status: 'verified' | 'warning' | 'pending';
  details?: string;
}

export interface Anomaly {
  id: string;
  title?: string;
  description?: string;
  village?: string;
  timestamp?: string;
  recordId: string;
  surveyNo: string;
  villageName: string;
  taluk: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  detectedDate: string;
  reason: string;
  recommendedAction: string;
  status: 'Open' | 'Under Investigation' | 'Resolved';
  hashDiscrepancy?: {
    expected: string;
    actual: string;
  };
}

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
  village?: string;
  status: 'verified' | 'processing' | 'flagged';
  extractedData?: {
    villageName: string;
    surveyNumber: string;
    dates: string;
    authority: string;
    documentType: string;
    parties: string;
    summary: string;
  };
}

export interface Complaint {
  id: string;
  surveyNo?: string;
  recordId: string;
  villageName: string;
  category: string;
  description: string;
  status: string;
  submittedDate: string;
  timeline: {
    title: string;
    date: string;
    description: string;
    completed: boolean;
  }[];
}

export interface AuditEntry {
  id: string;
  user: string;
  role: string;
  action: string;
  recordId: string;
  timestamp: string;
  txId: string;
  ipDeviceHash: string;
  status: 'Success' | 'Flagged' | 'Rejected';
}

export interface DatasetItem {
  id: string;
  name?: string;
  title?: string;
  category: 'Village Data' | 'Land Data' | 'GIS' | 'Rural Development' | 'Infrastructure' | 'Demographics' | 'Government Schemes';
  description: string;
  source: string;
  lastUpdated: string;
  coverage: string;
  format: string;
  accessLevel: 'Open Public' | 'Officer Restricted' | 'Research Authorized';
  recordsCount: string;
}

export interface PolicyScenarioResult {
  scenarioName?: string;
  agriLossPercent?: number;
  agriLossHectares?: number;
  revenueGainCr?: number;
  recommendation?: string;
  district: string;
  variable: string;
  changePercent: number;
  timeHorizon: string;
  observedData: {
    totalAreaSqKm: number;
    currentAgriculturalHa: number;
    currentUrbanHa: number;
    waterBodiesCount: number;
    disputeRatePercent: number;
  };
  modelledImpact: {
    agriculturalAreaChange: string;
    urbanBuiltUpChange: string;
    waterCatchmentRisk: string;
    infrastructurePressureIndex: number;
    estimatedDisputeIncreasePercent: string;
  };
  affectedIndicators: {
    name: string;
    impact: string;
    status: 'POSITIVE' | 'WARNING' | 'ALERT';
  }[];
  evidenceBase: string[];
  limitations: string;
}
