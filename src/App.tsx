import { useState, useEffect } from 'react';
import { 
  Agent, 
  AgentId, 
  AgentStatus, 
  CommentRow, 
  FileDetails, 
  TaskConfig, 
  InsightAnalysis, 
  MonitorAnalysis, 
  TriageAnalysis, 
  AnalyticsSummary, 
  CombinedInsights 
} from './types';
import { DEFAULT_PATIENT_ROWS } from './data/defaultDataset';
import { analyzeDataset } from './services/agentEngine';

// Components
import Header from './components/Header';
import VirtualOffice from './components/VirtualOffice';
import DataUpload from './components/DataUpload';
import AgentConfig from './components/AgentConfig';
import LiveProcessing from './components/LiveProcessing';
import ResultsDashboard from './components/ResultsDashboard';
import ExecutiveDashboard from './components/ExecutiveDashboard';

// Lucide Icons
import { 
  LayoutDashboard, PlayCircle, Settings, CheckCircle2, ShieldCheck, 
  ChevronRight, ArrowRight, Activity, Database, AlertCircle, Ban, 
  Sparkles, Layers, ListFilter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Default preloaded agent profiles
const INITIAL_AGENTS: Agent[] = [
  {
    id: 'insight',
    name: 'Patient Feedback Insight Agent',
    role: 'Clinical Sentiment & Theme analyst',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIOH-73uAHP6eae8e9Y-p-Qgoc1myPwABEXQaLmPDkHohmnTxWamW2DoGuXMgPApAXZVuVwDxeQP9iwJ6HH9zDhA0UA_tuXOptvzpkuyNjyQKrlNP3cbVnCdl7vajvRr_9duPYxU6EzwNpnlcL8bfTJQGGIb-5_jLkeWseccS2JAN9qMlUP5cTJP0lmrU2Md5WMzSvdjQH_nNcYflYChKt4jzmyqxyJsV51w3UVEukSm9nj74e7ervSgjcR-Vs7ORj9TqcrLKG1-5-',
    description: 'Deploys localized language processing models to classify patient comment themes, isolate core sentiment polarities, flag safety or accessibility risks, and compile clinical quality recommendations.',
    capabilities: [
      'Primary theme classification (Billing, Wait Time, Post-Op Care, scheduling)',
      'Clinical sentiment parsing & reasoning justifications',
      'Organizational risk & structural bias detection alerts',
      'Actionable quality improvement recommendations for nursing'
    ],
    status: 'Selected',
    progress: 0
  },
  {
    id: 'monitor',
    name: 'Patient Experience Monitoring Agent',
    role: 'Real-Time Trend Monitor & Equity Analyst',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsIfE9-lcBhX_v-2xxZnBw9CldEy90cc4yR7ZPKbLUnjLuxF7rO6kCedaDPdGLzrMwDNaEFY7iKtS4oExO6ecQwilNaCb8_4r6uCqxiQgvYEbq5O-JeUmBCmmcesAk_68B110dhagtTf5DgnVOsJBvQewlLi6uw9AO81_bp6tv3MXh68zgijefzh4z2zMNxi_nbz_HMs1zqlXwjj7WALgTjChqpfRtnzPN7DFJELAcOcWf3QcWaii9eF4h6XBblondCsCkqhiUrXvL',
    description: 'Reviews longitudinal surveys and compliance grids to measure healthcare equity, identify bottlenecks in vulnerable demographics, and format high-density executive-summary dashboards.',
    capabilities: [
      '7-step thorough experience auditing process',
      'Comprehensive healthcare equity and accessibility reviews',
      'Patient demographics & vulnerable group audit checklists',
      'Formatted executive summaries showing severity issues'
    ],
    status: 'Selected',
    progress: 0
  },
  {
    id: 'triage',
    name: 'Complaint Triage Agent',
    role: 'Incident Category & Escalation Router',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdpf1CayfhmHfl6PYDc_grGWfOaAJcjtcl74FMr7iI-jGoqChtAGPqhkb5cQ60suS3MdBgBGNoDJERfJM3cCR08zILj4O4kHQCE2esItiPuNBwOSpnYgfHdxxn21WWYNyRsjo4h7-71opalyt8lWJ8g5nHsPWkHUCBxiWuV-6ortce8u-rwMbQLpMX4RqYTGrU2NodFUr-4K9QPSPbuwsTi81JX2yvqa6CQ8avHkK7fEozApFHz1ask2HiEwOyS4gDHfMj9_DWRoK5',
    description: 'Triages patient complaints into 4 severity tiers (Level 1-4), maps regulatory risk dimensions, recommends medical routing (e.g. Risk Management, Billing, Nursing), and manages the Human-in-the-Loop review queue.',
    capabilities: [
      'Incidence category and dual secondary category mapping',
      'Clinical severity calculation (LEVEL 1 Low to LEVEL 4 Critical)',
      'Immediate routing recommendations (Compliance, Chief Medical Officer)',
      'Triggering safety & legal human reviews'
    ],
    status: 'Idle',
    progress: 0
  },
  {
    id: 'analytics',
    name: 'Healthcare Analytics Agent',
    role: 'Leadership Dashboard Compiler',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGoV-R-RA6ogFGOMUoO9FQpzDUTIzmLNiYJC8nQRLKRoOKn2j2Wy76FY3PMQYg5HvaOWZK2sj2t8MVv6sQ_BEuOE09WEBU92YdLlNRqEXsXHLKuovD2fJ2GfwrUM_s6UWuQScl5riDEARwm7R-mXAPS3BW7RkLEz6C9h1TNmAKRfZcyOo3HCZlXTSisxCO6hVhkbnkE6LnHKiN4lIIUYT6XZvbj7xNr3Hnzvcu6GPUCVI0vBT1HyKir7aaYZbXm4V6gGX7nU6gvzy-',
    description: 'Processes collective dataset arrays to visualize satisfaction scores, pinpoint process bottlenecks, track HIPAA risk monitoring, and forecast clinical opportunities for future AI agents.',
    capabilities: [
      'Total satisfaction & communication metrics aggregations',
      'Recharts bar & scatter distributions of specialties',
      'Automatic HIPAA privacy breach alerts',
      'Forecasting future digital AI opportunities'
    ],
    status: 'Selected',
    progress: 0
  }
];

const DEFAULT_FILE_DETAILS: FileDetails = {
  name: 'patient_feedback_q3.csv',
  size: 38400,
  rowCount: DEFAULT_PATIENT_ROWS.length,
  columns: [
    { name: 'PatientID', type: 'string' },
    { name: 'PatientName', type: 'string' },
    { name: 'ServiceLine', type: 'string' },
    { name: 'Comment', type: 'string' },
    { name: 'SatisfactionScore', type: 'number' },
    { name: 'FollowUpCompliant', type: 'boolean' }
  ]
};

const INITIAL_TASK_CONFIG: TaskConfig = {
  insightOptions: { detailedReasoning: true, flagSensitivities: true },
  monitorOptions: { assessEquity: true, riskThreshold: 'Moderate+' },
  triageOptions: { autoEscalateCritical: true, requireReviewForSafety: true },
  analyticsOptions: { includeAIAgents: true, equityReport: true }
};

export default function App() {
  // Application Screen Routing
  const [currentView, setCurrentView] = useState<'PORTAL' | 'DASHBOARD'>('PORTAL');
  const [activeDashboardSubTab, setActiveDashboardSubTab] = useState<'EXECUTIVE' | 'REPORTS'>('EXECUTIVE');
  const [activeReportTab, setActiveReportTab] = useState<AgentId>('insight');

  // Search filter
  const [searchTerm, setSearchTerm] = useState('');

  // Primary Datasets
  const [commentRows, setCommentRows] = useState<CommentRow[]>(DEFAULT_PATIENT_ROWS);
  const [fileDetails, setFileDetails] = useState<FileDetails | null>(DEFAULT_FILE_DETAILS);

  // Agent Profiles
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [taskConfig, setTaskConfig] = useState<TaskConfig>(INITIAL_TASK_CONFIG);

  // Live simulation processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAnalysisCompleted, setIsAnalysisCompleted] = useState(false);

  // Analysis Outputs compiled from agents
  const [insightsResult, setInsightsResult] = useState<InsightAnalysis[]>([]);
  const [monitorResult, setMonitorResult] = useState<MonitorAnalysis[]>([]);
  const [triageResult, setTriageResult] = useState<TriageAnalysis[]>([]);
  const [analyticsResult, setAnalyticsResult] = useState<AnalyticsSummary | null>(null);
  const [combinedInsights, setCombinedInsights] = useState<CombinedInsights | null>(null);

  // Set default parsed results for immediate interactive viewing on first load
  useEffect(() => {
    // Generate static placeholder results immediately for default dataset to allow immediate exploration
    // if the user navigates directly to the dashboard
    runOfflineAnalysisSilent();
  }, []);

  const runOfflineAnalysisSilent = async () => {
    // Silent generation of results based on default dataset rows for a smooth bootstrap
    const outputs = await analyzeDataset(DEFAULT_PATIENT_ROWS, ['insight', 'monitor', 'triage', 'analytics'], () => {});
    setInsightsResult(outputs.insights);
    setMonitorResult(outputs.monitor);
    setTriageResult(outputs.triage);
    setAnalyticsResult(outputs.analytics);
    setCombinedInsights(outputs.combined);
  };

  const handleToggleAgent = (id: AgentId) => {
    setAgents(prev => prev.map(agent => {
      if (agent.id === id) {
        return {
          ...agent,
          status: agent.status === 'Idle' ? 'Selected' : 'Idle',
          progress: 0
        };
      }
      return agent;
    }));
  };

  const handleOpenAgentWorkspace = (id: AgentId) => {
    // Jump straight to Reports tab and highlight the selected agent
    setActiveReportTab(id);
    setActiveDashboardSubTab('REPORTS');
    setCurrentView('DASHBOARD');
  };

  const handleFileLoaded = (file: FileDetails, rows: CommentRow[]) => {
    setFileDetails(file);
    setCommentRows(rows);
    setIsAnalysisCompleted(false); // Reset analysis completed when new file is loaded
  };

  const handleStartAnalysis = async () => {
    setIsProcessing(true);
    setIsAnalysisCompleted(false);

    // Filter agents currently online/selected
    const activeAgentIds = agents.filter(a => a.status !== 'Idle').map(a => a.id);

    // Set active agents to Processing
    setAgents(prev => prev.map(a => {
      if (a.status !== 'Idle') {
        return { ...a, status: 'Processing', progress: 0 };
      }
      return a;
    }));

    try {
      // Run the simulated parallel clinical analysis
      const outputs = await analyzeDataset(
        commentRows,
        activeAgentIds,
        (agentId, progress, step, remaining) => {
          // Progress update callback
          setAgents(prev => prev.map(a => {
            if (a.id === agentId) {
              return {
                ...a,
                progress,
                currentStep: step,
                remainingStages: remaining
              };
            }
            return a;
          }));
        }
      );

      // Assign findings
      setInsightsResult(outputs.insights);
      setMonitorResult(outputs.monitor);
      setTriageResult(outputs.triage);
      setAnalyticsResult(outputs.analytics);
      setCombinedInsights(outputs.combined);

      // Mark agents as Completed
      setAgents(prev => prev.map(a => {
        if (a.status === 'Processing') {
          return { ...a, status: 'Completed', progress: 100 };
        }
        return a;
      }));

      setIsProcessing(false);
      setIsAnalysisCompleted(true);
      
      // Auto-route to combined executive summary on complete!
      setTimeout(() => {
        setCurrentView('DASHBOARD');
        setActiveDashboardSubTab('EXECUTIVE');
      }, 1000);

    } catch (err) {
      setIsProcessing(false);
      setAgents(prev => prev.map(a => {
        if (a.status === 'Processing') {
          return { ...a, status: 'Error', progress: 0 };
        }
        return a;
      }));
    }
  };

  const handleCancelAnalysis = () => {
    setIsProcessing(false);
    setAgents(prev => prev.map(a => {
      if (a.status === 'Processing') {
        return { ...a, status: 'Selected', progress: 0, currentStep: undefined, remainingStages: undefined };
      }
      return a;
    }));
  };

  const handleUpdateQueueItemStatus = (id: string, status: 'Approved' | 'Flagged' | 'Dismissed', notes: string) => {
    if (!combinedInsights) return;
    const updatedQueue = combinedInsights.humanReviewQueue.map(item => {
      if (item.id === id) {
        return { ...item, status, reviewerNotes: notes };
      }
      return item;
    });
    setCombinedInsights({
      ...combinedInsights,
      humanReviewQueue: updatedQueue
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">
      
      {/* Top Header Navigation */}
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {/* Primary Layout Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-8">
        
        {/* Navigation Mode Sub-Bar */}
        <div className="flex justify-between items-center bg-white rounded-xl border border-slate-200/50 p-3 shadow-sm">
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView('PORTAL')}
              className={`px-4 py-2 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 ${
                currentView === 'PORTAL'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              🏢 Virtual Offices & Workspace
            </button>
            <button
              onClick={() => setCurrentView('DASHBOARD')}
              className={`px-4 py-2 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 ${
                currentView === 'DASHBOARD'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              📋 Executive Analytics Board
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-400 font-semibold uppercase">
              Current Dataset:
            </span>
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold border border-blue-100 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
              {fileDetails ? fileDetails.name : 'No file loaded'}
            </span>
          </div>
        </div>

        {/* View Router */}
        <AnimatePresence mode="wait">
          {currentView === 'PORTAL' ? (
            <motion.div
              key="portal-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* LEFT COLUMN: Data Upload & System Parameters Configuration (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                
                {/* Upload and validate panel */}
                <DataUpload 
                  onFileLoaded={handleFileLoaded} 
                  fileDetails={fileDetails} 
                  parsedRows={commentRows} 
                />

                {/* Workflow Configuration panel */}
                <AgentConfig
                  agents={agents}
                  taskConfig={taskConfig}
                  onUpdateConfig={setTaskConfig}
                  onStartAnalysis={handleStartAnalysis}
                  onCancelAnalysis={handleCancelAnalysis}
                  isProcessing={isProcessing}
                />

                {/* Live simulation progress monitor */}
                {(isProcessing || isAnalysisCompleted) && (
                  <LiveProcessing 
                    agents={agents} 
                    isProcessing={isProcessing} 
                    onCancel={handleCancelAnalysis} 
                  />
                )}
              </div>

              {/* RIGHT COLUMN: Virtual Office Grid containing 4 clickable rooms (8 cols) */}
              <div className="lg:col-span-8">
                <VirtualOffice 
                  agents={agents} 
                  onToggleAgent={handleToggleAgent} 
                  onOpenAgentWorkspace={handleOpenAgentWorkspace} 
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Executive vs Reports tab switcher */}
              <div className="flex border-b border-slate-200 gap-6">
                <button
                  onClick={() => setActiveDashboardSubTab('EXECUTIVE')}
                  className={`pb-3 text-sm font-bold font-sans transition-all border-b-2 relative ${
                    activeDashboardSubTab === 'EXECUTIVE'
                      ? 'text-blue-600 border-blue-600'
                      : 'text-slate-500 hover:text-slate-700 border-transparent'
                  }`}
                >
                  🤝 Combined Executive Synthesis
                </button>
                <button
                  onClick={() => setActiveDashboardSubTab('REPORTS')}
                  className={`pb-3 text-sm font-bold font-sans transition-all border-b-2 relative ${
                    activeDashboardSubTab === 'REPORTS'
                      ? 'text-blue-600 border-blue-600'
                      : 'text-slate-500 hover:text-slate-700 border-transparent'
                  }`}
                >
                  📁 Individual Agent Reports
                </button>
              </div>

              {/* Nested Dashboard Tab Views */}
              {activeDashboardSubTab === 'EXECUTIVE' ? (
                <ExecutiveDashboard
                  combinedInsights={combinedInsights}
                  onUpdateQueueItemStatus={handleUpdateQueueItemStatus}
                />
              ) : (
                <ResultsDashboard
                  activeTab={activeReportTab}
                  setActiveTab={setActiveReportTab}
                  insights={insightsResult}
                  monitor={monitorResult}
                  triage={triageResult}
                  analytics={analyticsResult}
                  commentRows={commentRows}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Persistent Floor Action Ribbon */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/60 h-20 shadow-[0_-8px_24px_-10px_rgba(0,0,0,0.08)] flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex flex-col text-left">
              <span className="font-sans text-sm font-bold text-slate-800">
                {agents.filter(a => a.status !== 'Idle').length} Active Offices Online
              </span>
              <span className="text-[10px] font-mono text-slate-400 font-medium">
                Parallel Multi-Agent Grid Active
              </span>
            </div>
            
            {/* Swarm Avatars */}
            <div className="flex -space-x-2 pl-2">
              {agents.filter(a => a.status !== 'Idle').map(agent => (
                <img
                  key={agent.id}
                  src={agent.avatar}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm"
                  alt=""
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {currentView === 'PORTAL' ? (
              <button
                onClick={() => setCurrentView('DASHBOARD')}
                className="bg-slate-900 text-white hover:bg-slate-800 px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                Open Analytics Board
              </button>
            ) : (
              <button
                onClick={() => setCurrentView('PORTAL')}
                className="bg-slate-900 text-white hover:bg-slate-800 px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                Back to Virtual Offices
              </button>
            )}

            {!isProcessing && (
              <button
                onClick={handleStartAnalysis}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shadow-md shadow-blue-100"
              >
                <Activity className="w-4 h-4" /> Run Synthesis Analysis
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
