import { useState } from 'react';
import { 
  AgentId, 
  InsightAnalysis, 
  MonitorAnalysis, 
  TriageAnalysis, 
  AnalyticsSummary, 
  CommentRow
} from '../types';
import { 
  Search, Filter, Download, ArrowUpDown, ChevronDown, CheckCircle2, 
  AlertTriangle, ShieldCheck, HelpCircle, Users, MessageSquare, 
  TrendingUp, RefreshCw, BarChart2, ShieldAlert, Award, AlertCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell 
} from 'recharts';

interface ResultsDashboardProps {
  activeTab: AgentId;
  setActiveTab: (tab: AgentId) => void;
  insights: InsightAnalysis[];
  monitor: MonitorAnalysis[];
  triage: TriageAnalysis[];
  analytics: AnalyticsSummary | null;
  commentRows: CommentRow[];
}

export default function ResultsDashboard({
  activeTab,
  setActiveTab,
  insights,
  monitor,
  triage,
  analytics,
  commentRows
}: ResultsDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('ALL');
  const [selectedServiceLine, setSelectedServiceLine] = useState<string>('ALL');
  
  // Inspector detail states for detailed views
  const [inspectMonitorRow, setInspectMonitorRow] = useState<string | null>(null);
  const [inspectTriageRow, setInspectTriageRow] = useState<string | null>(null);

  // Filter logic helper
  const matchesFilter = (rowComment: string, serviceLine: string, sentiment?: string) => {
    const textMatch = rowComment.toLowerCase().includes(searchTerm.toLowerCase());
    const serviceMatch = selectedServiceLine === 'ALL' || serviceLine === selectedServiceLine;
    const sentimentMatch = selectedSentiment === 'ALL' || !sentiment || sentiment.toUpperCase() === selectedSentiment.toUpperCase();
    return textMatch && serviceMatch && sentimentMatch;
  };

  const filteredInsights = insights.filter(i => matchesFilter(i.commentText, i.serviceLine, i.sentiment));
  const filteredMonitor = monitor.filter(m => matchesFilter(m.commentText, m.serviceLine, m.sentiment));
  const filteredTriage = triage.filter(t => matchesFilter(t.commentText, t.serviceLine));

  const allServiceLines = Array.from(new Set(commentRows.map(r => r.serviceLine)));

  // Mock download CSV generator
  const triggerCSVDownload = (agentId: AgentId) => {
    let headers = '';
    let rowsData = '';

    if (agentId === 'insight') {
      headers = 'PatientID,ServiceLine,Theme,Sentiment,OperationalIssue,RecommendedAction\n';
      rowsData = filteredInsights.map(i => 
        `"${i.rowId}","${i.serviceLine}","${i.theme}","${i.sentiment}","${i.operationalIssue.replace(/"/g, '""')}","${i.recommendedAction.replace(/"/g, '""')}"`
      ).join('\n');
    } else if (agentId === 'monitor') {
      headers = 'PatientID,ServiceLine,Theme,Sentiment,RiskLevel,ExecutiveSummary\n';
      rowsData = filteredMonitor.map(m => 
        `"${m.rowId}","${m.serviceLine}","${m.theme}","${m.sentiment}","${m.riskLevel}","${m.summary.primaryIssue.replace(/"/g, '""')}"`
      ).join('\n');
    } else if (agentId === 'triage') {
      headers = 'PatientID,Category,SeverityLevel,Department,EscalationPriority,HumanReviewStatus\n';
      rowsData = filteredTriage.map(t => 
        `"${t.rowId}","${t.category}","${t.severityLevel}","${t.department}","${t.escalationPriority}","${t.humanReview}"`
      ).join('\n');
    } else {
      headers = 'Metric,Value\n';
      if (analytics) {
        rowsData = `Total Analyzed,${analytics.totalAnalyzed}\nAverage Satisfaction,${analytics.avgSatisfaction}\nAverage Communication,${analytics.avgCommunication}\nCompliance,${analytics.followUpRate}%`;
      }
    }

    const blob = new Blob([headers + rowsData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinical_agent_${agentId}_outputs.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getSeverityBadge = (lvl: string) => {
    switch (lvl) {
      case 'LEVEL 1':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'LEVEL 2':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'LEVEL 3':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'LEVEL 4':
        return 'bg-red-100 text-red-800 border-red-200 animate-pulse';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getEscalationBadge = (prio: string) => {
    switch (prio) {
      case 'Routine':
        return 'bg-slate-50 text-slate-600 border-slate-200';
      case 'Priority':
        return 'bg-amber-50 text-amber-700 border-amber-200 font-bold';
      case 'Immediate':
        return 'bg-red-50 text-red-700 border-red-200 font-bold animate-pulse';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  const getSentimentBadge = (sent: string) => {
    switch (sent) {
      case 'Positive':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Negative':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Mixed':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col" id="results-dashboard-container">
      {/* Tab Navigations */}
      <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 overflow-x-auto gap-2">
        <button
          onClick={() => setActiveTab('insight')}
          className={`px-4 py-2.5 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'insight'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🧠 Feedback Insight Agent
        </button>
        <button
          onClick={() => setActiveTab('monitor')}
          className={`px-4 py-2.5 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'monitor'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🖥️ Experience Monitor
        </button>
        <button
          onClick={() => setActiveTab('triage')}
          className={`px-4 py-2.5 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'triage'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          📨 Complaint Triage Agent
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2.5 rounded-lg text-xs font-sans font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          📊 Analytics Dashboard
        </button>
      </div>

      {/* Unified Filters toolbar (Except for Analytics tab) */}
      {activeTab !== 'analytics' && (
        <div className="p-4 border-b border-slate-100 bg-white flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50/50"
                placeholder="Search patient comments..."
                value={searchTerm}
                onInput={(e) => setSearchTerm((e.target as HTMLInputElement).value)}
              />
            </div>

            {/* Sentiment dropdown */}
            <select
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-slate-50/50 text-slate-600 focus:outline-none cursor-pointer"
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
            >
              <option value="ALL">All Sentiments</option>
              <option value="POSITIVE">Positive</option>
              <option value="NEGATIVE">Negative</option>
              <option value="MIXED">Mixed</option>
              <option value="NEUTRAL">Neutral</option>
            </select>

            {/* Service Line dropdown */}
            <select
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-slate-50/50 text-slate-600 focus:outline-none cursor-pointer"
              value={selectedServiceLine}
              onChange={(e) => setSelectedServiceLine(e.target.value)}
            >
              <option value="ALL">All Service Lines</option>
              {allServiceLines.map((line, i) => (
                <option key={i} value={line}>{line}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => triggerCSVDownload(activeTab)}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-xs font-bold transition-all w-full sm:w-auto justify-center"
          >
            <Download className="w-3.5 h-3.5" /> Export Findings (.CSV)
          </button>
        </div>
      )}

      {/* Workspace Display Area */}
      <div className="p-5 overflow-x-auto">

        {/* ==================== TAB 1: INSIGHT AGENT ==================== */}
        {activeTab === 'insight' && (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 border border-slate-200/60 rounded-lg p-3 text-[11px] text-slate-500 leading-relaxed font-medium">
              💡 <strong>Thematic Insight Agent:</strong> Isolates primary theme, identifies clinical process bottlenecks, reviews accessibility barriers, and recommends immediate actionable quality improvements.
            </div>

            {filteredInsights.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs font-semibold">
                No matching insights found under these filters.
              </div>
            ) : (
              <div className="border border-slate-200/60 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 font-mono uppercase tracking-wider text-slate-400 text-[10px] font-bold">
                      <th className="p-3 pl-4">Patient</th>
                      <th className="p-3">Primary Theme</th>
                      <th className="p-3">Sentiment</th>
                      <th className="p-3">Operational Issues & Risk Concerns</th>
                      <th className="p-3 pr-4">Actionable Recommendations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInsights.map((i, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                        {/* Patient info */}
                        <td className="p-3 pl-4 align-top w-48">
                          <div className="font-semibold text-slate-800 text-[11px] font-mono">{i.rowId}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{i.serviceLine}</div>
                          <div className="text-[10px] text-slate-500 mt-2 leading-relaxed h-12 overflow-y-auto pr-1 bg-slate-50 border border-slate-100 rounded p-1">
                            "{i.commentText}"
                          </div>
                        </td>

                        {/* Theme */}
                        <td className="p-3 align-top w-36 font-semibold text-slate-700">
                          <span className="inline-block bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded-full text-[10px] border border-blue-100 font-bold">
                            {i.theme}
                          </span>
                        </td>

                        {/* Sentiment */}
                        <td className="p-3 align-top w-28">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getSentimentBadge(i.sentiment)}`}>
                            {i.sentiment}
                          </span>
                        </td>

                        {/* Problems & Risks */}
                        <td className="p-3 align-top leading-relaxed max-w-sm">
                          <div className="text-[11px] text-slate-800 font-semibold mb-1">
                            Process Bottleneck:
                          </div>
                          <div className="text-[11px] text-slate-600 mb-2">
                            {i.operationalIssue}
                          </div>
                          <div className="text-[11px] text-red-800 font-semibold mb-0.5 flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Risk or Bias Concern:
                          </div>
                          <div className="text-[11px] text-red-950 font-medium">
                            {i.riskConcern}
                          </div>
                        </td>

                        {/* Recommendations */}
                        <td className="p-3 pr-4 align-top leading-relaxed max-w-xs">
                          <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-[11px] text-slate-700 font-semibold border-l-4 border-l-blue-600">
                            {i.recommendedAction}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: MONITORING AGENT ==================== */}
        {activeTab === 'monitor' && (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 border border-slate-200/60 rounded-lg p-3 text-[11px] text-slate-500 leading-relaxed font-medium">
              🖥️ <strong>Patient Experience Monitoring Agent:</strong> Performs an exhaustive 7-step clinical audit for every feedback comment, evaluating health equity, organizational risk levels, and compiling formatted executive summaries.
            </div>

            {filteredMonitor.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs font-semibold">
                No matching reports found.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredMonitor.map((m, idx) => {
                  const isInspected = inspectMonitorRow === m.rowId;

                  return (
                    <div 
                      key={idx} 
                      className={`border rounded-xl shadow-sm transition-all overflow-hidden ${
                        isInspected ? 'border-blue-500 ring-2 ring-blue-50/50' : 'border-slate-200/60 bg-white'
                      }`}
                    >
                      {/* Clickable Header */}
                      <div 
                        onClick={() => setInspectMonitorRow(isInspected ? null : m.rowId)}
                        className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 cursor-pointer hover:bg-slate-50/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 text-xs font-bold font-mono">
                            {m.rowId}
                          </div>
                          <div>
                            <h4 className="font-sans text-xs font-bold text-slate-800 flex items-center gap-2">
                              {m.theme}
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getSentimentBadge(m.sentiment)}`}>
                                {m.sentiment}
                              </span>
                            </h4>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{m.serviceLine}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-end">
                          <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold border uppercase tracking-wider ${
                            m.riskLevel === 'High Risk' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}>
                            {m.riskLevel}
                          </span>
                          <span className="text-blue-600 text-[11px] font-bold flex items-center gap-1.5 hover:underline">
                            {isInspected ? 'Collapse Steps' : 'View 7-Step Audit'}
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isInspected ? 'rotate-180' : ''}`} />
                          </span>
                        </div>
                      </div>

                      {/* Expandable 7-Step Report */}
                      {isInspected && (
                        <div className="border-t border-slate-100 bg-slate-50/30 p-5 flex flex-col gap-4">
                          <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed text-slate-600">
                            <strong>Patient Comment:</strong> "{m.commentText}"
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left Column Steps */}
                            <div className="flex flex-col gap-3">
                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 1: Theme Classification
                                </h5>
                                <p className="text-xs text-slate-700 font-semibold flex flex-wrap gap-1.5">
                                  Primary: <span className="text-blue-700 font-bold">{m.theme}</span>
                                  {m.secondaryThemes.length > 0 && (
                                    <>
                                      | Secondary: 
                                      {m.secondaryThemes.map((st, i) => (
                                        <span key={i} className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px]">{st}</span>
                                      ))}
                                    </>
                                  )}
                                </p>
                              </div>

                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 2: Sentiment Polarity Analysis
                                </h5>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                  Classified as <strong className="text-slate-800">{m.sentiment}</strong>. {m.reasoning}
                                </p>
                              </div>

                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 3: Operational Problem Identification
                                </h5>
                                <p className="text-xs text-slate-700 font-medium">
                                  {m.operationalIssue}
                                </p>
                              </div>
                            </div>

                            {/* Right Column Steps */}
                            <div className="flex flex-col gap-3">
                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 4: Healthcare Equity & Accessibility Audit
                                </h5>
                                <p className="text-xs text-slate-700 font-medium flex items-start gap-1">
                                  <Users className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                  <span>{m.equityConcern}</span>
                                </p>
                              </div>

                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 5: Organizational Risk Assessment
                                </h5>
                                <p className="text-xs text-red-950 font-medium bg-red-50/50 border border-red-100/50 rounded p-2 flex items-start gap-1.5">
                                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                                  <span>Evaluated at <strong>{m.riskLevel}</strong>. Direct focus required due to safety compliance or accessibility barriers.</span>
                                </p>
                              </div>

                              <div>
                                <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1">
                                  Step 6: Actionable Recommendation
                                </h5>
                                <p className="text-xs text-slate-800 font-semibold border-l-2 border-teal-600 pl-2">
                                  {m.recommendation}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Executive Summary Section (Step 7) */}
                          <div className="border-t border-slate-200/60 pt-3 mt-1.5">
                            <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-1.5">
                              Step 7: Formatted Executive Summary
                            </h5>
                            <div className="bg-slate-900 text-slate-100 rounded-lg p-4 font-mono text-[11px] leading-relaxed flex flex-col gap-1 shadow-sm">
                              <div><span className="text-teal-400 font-bold">PRIMARY ISSUE:</span> {m.summary.primaryIssue}</div>
                              <div><span className="text-teal-400 font-bold">SEVERITY LEVEL:</span> {m.summary.severity}</div>
                              <div><span className="text-teal-400 font-bold">RECOMMENDED ACTION:</span> {m.summary.recommendedAction}</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: COMPLAINT TRIAGE AGENT ==================== */}
        {activeTab === 'triage' && (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 border border-slate-200/60 rounded-lg p-3 text-[11px] text-slate-500 leading-relaxed font-medium">
              🚨 <strong>Complaint Triage Agent:</strong> Runs rapid risk categorizations, severity calculations (Levels 1-4), flags compliance issues, recommends department routing, and establishes human review required queues.
            </div>

            {filteredTriage.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs font-semibold">
                No triage reports found.
              </div>
            ) : (
              <div className="border border-slate-200/60 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 font-mono uppercase tracking-wider text-slate-400 text-[10px] font-bold">
                      <th className="p-3 pl-4">Patient Complaint</th>
                      <th className="p-3">Severity & Justification</th>
                      <th className="p-3">Risk Flags</th>
                      <th className="p-3">Department Route</th>
                      <th className="p-3">Review Status</th>
                      <th className="p-3 pr-4">Triage Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTriage.map((t, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                        {/* Patient info & comment */}
                        <td className="p-3 pl-4 align-top w-52">
                          <div className="font-semibold text-slate-800 text-[11px] font-mono">{t.rowId}</div>
                          <div className="text-[10px] text-slate-400 font-semibold">{t.patientName}</div>
                          <div className="text-[10px] text-slate-500 mt-2 leading-relaxed h-11 overflow-y-auto pr-1 bg-slate-50 border border-slate-100 rounded p-1">
                            "{t.commentText}"
                          </div>
                        </td>

                        {/* Severity */}
                        <td className="p-3 align-top w-48 leading-relaxed">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold border mb-1.5 ${getSeverityBadge(t.severityLevel)}`}>
                            {t.severityLevel}
                          </span>
                          <div className="text-[10px] text-slate-600 font-medium">
                            {t.severityJustification}
                          </div>
                        </td>

                        {/* Risk Flags */}
                        <td className="p-3 align-top w-36">
                          <div className="flex flex-col gap-1">
                            {t.riskFlags.length === 0 ? (
                              <span className="text-[10px] text-slate-400 font-medium">None detected</span>
                            ) : (
                              t.riskFlags.map((rf, i) => (
                                <span key={i} className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-[9px] font-semibold border border-red-100">
                                  <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                  {rf.split(' ')[0]} Risk
                                </span>
                              ))
                            )}
                          </div>
                        </td>

                        {/* Department Route */}
                        <td className="p-3 align-top w-40">
                          <div className="text-[11px] text-slate-800 font-bold mb-1 leading-none">{t.department}</div>
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] border ${getEscalationBadge(t.escalationPriority)}`}>
                            {t.escalationPriority} speed
                          </span>
                        </td>

                        {/* Review Status */}
                        <td className="p-3 align-top w-36">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold border ${
                            t.humanReview === 'Human Review Required' 
                              ? 'bg-red-50 text-red-700 border-red-200' 
                              : t.humanReview === 'Human Review Recommended'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {t.humanReview}
                          </span>
                        </td>

                        {/* Triage summary */}
                        <td className="p-3 pr-4 align-top w-48 font-medium text-slate-600 leading-normal">
                          {t.summary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: ANALYTICS DASHBOARD ==================== */}
        {activeTab === 'analytics' && (
          <div className="flex flex-col gap-6">
            {!analytics ? (
              <div className="text-center py-10 text-slate-400 text-xs font-semibold">
                No analytics available. Run analysis above to populate.
              </div>
            ) : (
              <div className="flex flex-col gap-6" id="analytics-grid-section">
                
                {/* SECTION 1: Executive KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-1 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Total Analyzed</span>
                    <span className="text-2xl font-bold text-slate-800 font-mono tracking-tight">{analytics.totalAnalyzed}</span>
                    <span className="text-[9px] text-slate-400 mt-1 leading-none">Patient comments parsed</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-1 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Avg Satisfaction</span>
                    <span className="text-2xl font-bold text-slate-800 font-mono tracking-tight">{analytics.avgSatisfaction} <span className="text-xs text-slate-400">/ 5.0</span></span>
                    <span className="text-[9px] text-slate-400 mt-1 leading-none">Overall experience rating</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-1 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Avg Communication</span>
                    <span className="text-2xl font-bold text-slate-800 font-mono tracking-tight">{analytics.avgCommunication} <span className="text-xs text-slate-400">/ 5.0</span></span>
                    <span className="text-[9px] text-slate-400 mt-1 leading-none">Clinical clarity score</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-1 shadow-sm">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Follow-Up Compliance</span>
                    <span className="text-2xl font-bold text-slate-800 font-mono tracking-tight">{analytics.followUpRate}%</span>
                    <span className="text-[9px] text-slate-400 mt-1 leading-none">Adherence checklist met</span>
                  </div>
                </div>

                {/* SECTION 2: Recharts Visualizations */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Chart A: Satisfaction Distribution */}
                  <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                    <h4 className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <BarChart2 className="w-4 h-4 text-slate-400" /> Patient Satisfaction Distribution (1-5)
                    </h4>
                    <div className="h-48 w-full text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={analytics.satisfactionDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                          <XAxis dataKey="score" stroke="#94A3B8" fontSize={10} />
                          <YAxis stroke="#94A3B8" fontSize={10} />
                          <Tooltip cursor={{ fill: '#F1F5F9' }} />
                          <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart B: Satisfaction by Service Line */}
                  <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                    <h4 className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-slate-400" /> Avg Experience by Specialty Care
                    </h4>
                    <div className="h-48 w-full text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={analytics.satisfactionByServiceLine} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                          <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} interval={0} />
                          <YAxis stroke="#94A3B8" fontSize={10} domain={[0, 5]} />
                          <Tooltip />
                          <Bar dataKey="satisfaction" fill="#0D9488" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* SECTION 3: NLP analysis, Keywords and Themes */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                    <h4 className="font-sans text-xs font-bold text-slate-700">Top Theme Distributions</h4>
                    <div className="flex flex-col gap-2">
                      {analytics.themeDistribution.map((td, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-600 truncate max-w-xs">{td.name}</span>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-slate-400 font-bold">{td.count} cases</span>
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${getSentimentBadge(td.sentiment)}`}>
                              {td.sentiment}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                    <h4 className="font-sans text-xs font-bold text-slate-700">NLP Keyword Tag Clouds</h4>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {analytics.topKeywords.map((kw, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-xs font-semibold text-slate-700">
                          {kw.word}
                          <span className="bg-slate-200 text-slate-600 rounded-full w-4.5 h-4.5 flex items-center justify-center font-mono text-[9px] font-bold">
                            {kw.count}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* SECTION 4 & 5: Hidden Organizational Problems */}
                <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                  <h4 className="font-sans text-xs font-bold text-slate-700">Hidden Clinical Process Bottlenecks</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {analytics.hiddenProblems.map((prob, i) => (
                      <div key={i} className="border border-slate-100 rounded-lg p-3 bg-slate-50 flex flex-col justify-between gap-2.5">
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-1.5">
                            <h5 className="font-sans text-xs font-bold text-slate-800 leading-tight truncate">{prob.title}</h5>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                              prob.impact === 'High' ? 'bg-red-100 text-red-800' : 'bg-slate-200 text-slate-600'
                            }`}>
                              {prob.impact} Impact
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-normal">{prob.description}</p>
                        </div>
                        <div className="flex justify-between items-center text-[10px] border-t border-slate-200/50 pt-2 font-mono font-semibold text-slate-400">
                          <span>{prob.serviceLine}</span>
                          <span className="text-slate-600">{prob.metric}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SECTION 6: Healthcare Equity and Accessibility */}
                <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                  <h4 className="font-sans text-xs font-bold text-slate-700">Healthcare Equity & Vulnerable Patient Audit</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {analytics.equityMetrics.map((eq, i) => (
                      <div key={i} className="border border-slate-100 rounded-lg p-3.5 bg-slate-50/50 flex flex-col gap-2 border-l-4 border-l-teal-600">
                        <div className="flex justify-between items-center">
                          <h5 className="font-sans text-xs font-bold text-slate-800">{eq.persona}</h5>
                          <span className="font-mono text-xs font-bold text-teal-700">Satisfy: {eq.satisfaction} / 5.0</span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-normal">{eq.challenges}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SECTION 7: AI Risk Monitoring (Exposed Cases) */}
                <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                  <h4 className="font-sans text-xs font-bold text-red-800 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" /> AI Risk Compliance Monitoring
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    {analytics.riskMonitoring.map((risk, i) => (
                      <div key={i} className="p-3 bg-red-50/40 border border-red-100 rounded-lg flex flex-col sm:flex-row justify-between gap-3 text-xs leading-normal">
                        <div>
                          <div className="font-semibold text-red-950 flex items-center gap-2">
                            <span>{risk.flagType}</span>
                            <span className="font-mono text-[10px] text-red-600 bg-red-100/50 px-1.5 rounded">{risk.severity}</span>
                          </div>
                          <p className="text-slate-600 mt-1">"{risk.comment}"</p>
                        </div>
                        <div className="text-[11px] text-red-900 font-medium sm:w-80 bg-white border border-red-100/50 rounded p-2 self-start sm:self-auto leading-relaxed">
                          <strong>Triage Reason:</strong> {risk.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SECTION 8: Future AI Agent Opportunities */}
                <div className="border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm bg-white">
                  <h4 className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-slate-400" /> Clinically Identified AI Opportunities
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analytics.aiAgentRecommendations.map((rec, i) => (
                      <div key={i} className="border border-slate-100 rounded-lg p-3.5 bg-slate-50 flex flex-col gap-2 border-t-4 border-t-blue-600">
                        <h5 className="font-sans text-xs font-bold text-slate-800 leading-tight">{rec.name}</h5>
                        <p className="text-[11px] text-slate-500 leading-relaxed"><strong className="text-slate-600">Purpose:</strong> {rec.purpose}</p>
                        <p className="text-[11px] text-teal-800 leading-relaxed font-semibold bg-teal-50 border border-teal-100 rounded px-2 py-1 mt-1">
                          Expected Impact: {rec.impact}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SECTION 9: Executive Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
                    <h4 className="font-sans text-xs font-bold text-slate-700">Top 5 Quality Priorities</h4>
                    <ul className="flex flex-col gap-2.5">
                      {analytics.executiveRecommendations.topPriorities.map((item, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                          <span className="bg-blue-600 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-[9px] font-mono shrink-0 mt-0.5">{i+1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
                    <h4 className="font-sans text-xs font-bold text-slate-700">Operational Quick Wins (3m)</h4>
                    <ul className="flex flex-col gap-2.5">
                      {analytics.executiveRecommendations.quickWins.map((item, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                          <span className="bg-teal-600 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-[9px] font-mono shrink-0 mt-0.5">{i+1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
                    <h4 className="font-sans text-xs font-bold text-slate-700">Long-Term AI Plans (6-12m)</h4>
                    <ul className="flex flex-col gap-2.5">
                      {analytics.executiveRecommendations.longTermAI.map((item, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                          <span className="bg-slate-800 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-[9px] font-mono shrink-0 mt-0.5">{i+1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
