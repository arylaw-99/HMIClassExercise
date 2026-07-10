export type AgentId = 'insight' | 'monitor' | 'triage' | 'analytics';

export type AgentStatus = 'Idle' | 'Selected' | 'Processing' | 'Completed' | 'Error';

export interface Agent {
  id: AgentId;
  name: string;
  role: string;
  avatar: string;
  description: string;
  capabilities: string[];
  status: AgentStatus;
  progress: number; // 0 to 100
  currentStep?: string;
  remainingStages?: string[];
  completedCount?: number;
  totalCount?: number;
}

export interface CommentRow {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  visitType: string; // Inpatient, Outpatient, Emergency
  serviceLine: string; // Neural Surgery, Pediatrics, Cardiology, Emergency, General Practice, Billing/Admin, etc.
  feedbackDate: string;
  comment: string;
  satisfactionScore: number; // 1-5
  communicationRating: number; // 1-5
  followUpCompliant: boolean;
  language?: string;
  persona?: string; // Older Adult, Rural, Veteran, etc.
}

export interface InsightAnalysis {
  rowId: string;
  commentText: string;
  serviceLine: string;
  theme: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  riskConcern: string;
  recommendedAction: string;
}

export interface MonitorAnalysis {
  rowId: string;
  commentText: string;
  serviceLine: string;
  theme: string;
  secondaryThemes: string[];
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  reasoning: string;
  operationalIssue: string;
  equityConcern: string;
  riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  recommendation: string;
  summary: {
    primaryIssue: string;
    severity: string;
    recommendedAction: string;
  };
}

export interface TriageAnalysis {
  rowId: string;
  commentText: string;
  patientName: string;
  serviceLine: string;
  category: string;
  secondaryCategories: string[];
  severityLevel: 'LEVEL 1' | 'LEVEL 2' | 'LEVEL 3' | 'LEVEL 4';
  severityJustification: string;
  riskFlags: string[];
  department: string;
  escalationPriority: 'Routine' | 'Priority' | 'Immediate';
  humanReview: 'AI Review Only' | 'Human Review Recommended' | 'Human Review Required';
  summary: string;
}

export interface AnalyticsSummary {
  totalAnalyzed: number;
  avgSatisfaction: number;
  avgCommunication: number;
  followUpRate: number;
  serviceLineCount: number;
  satisfactionDistribution: { score: number; count: number }[];
  satisfactionByServiceLine: { name: string; satisfaction: number; count: number }[];
  satisfactionByVisitType: { name: string; satisfaction: number }[];
  satisfactionByPersona: { name: string; satisfaction: number }[];
  themeDistribution: { name: string; count: number; sentiment: string }[];
  topKeywords: { word: string; count: number }[];
  hiddenProblems: {
    title: string;
    description: string;
    serviceLine: string;
    metric: string;
    impact: 'High' | 'Medium' | 'Low';
  }[];
  equityMetrics: {
    persona: string;
    satisfaction: number;
    challenges: string;
  }[];
  riskMonitoring: {
    rowId: string;
    patientName: string;
    comment: string;
    flagType: string;
    severity: string;
    reason: string;
  }[];
  aiAgentRecommendations: {
    name: string;
    purpose: string;
    impact: string;
  }[];
  executiveRecommendations: {
    topPriorities: string[];
    quickWins: string[];
    longTermAI: string[];
  };
}

export interface CombinedInsights {
  findingsShared: {
    agentIds: AgentId[];
    title: string;
    description: string;
    evidenceCount: number;
  }[];
  patternsDetected: {
    title: string;
    description: string;
    agentsReporting: string[];
    riskLevel: 'High' | 'Medium' | 'Low';
  }[];
  conflictingFindings: {
    title: string;
    description: string;
    conflict: string;
    resolution: string;
  }[];
  humanReviewQueue: {
    id: string;
    patientId: string;
    patientName: string;
    comment: string;
    reasonForReview: string;
    severity: 'High' | 'Critical';
    departmentRecommended: string;
    status: 'Pending' | 'Approved' | 'Flagged' | 'Dismissed';
    reviewerNotes?: string;
  }[];
  recommendedNextActions: {
    action: string;
    owner: string;
    urgency: 'Routine' | 'Priority' | 'Immediate';
  }[];
}

export interface TaskConfig {
  insightOptions: {
    detailedReasoning: boolean;
    flagSensitivities: boolean;
  };
  monitorOptions: {
    assessEquity: boolean;
    riskThreshold: 'All' | 'Moderate+' | 'High Only';
  };
  triageOptions: {
    autoEscalateCritical: boolean;
    requireReviewForSafety: boolean;
  };
  analyticsOptions: {
    includeAIAgents: boolean;
    equityReport: boolean;
  };
}

export interface FileDetails {
  name: string;
  size: number;
  rowCount: number;
  columns: { name: string; type: string }[];
}
