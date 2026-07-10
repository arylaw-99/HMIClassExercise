import { useState } from 'react';
import { CombinedInsights, AgentId } from '../types';
import { 
  ShieldAlert, CheckCircle, Brain, Monitor, Mail, BarChart3, 
  HelpCircle, AlertTriangle, ArrowRight, UserCheck, ShieldCheck, 
  CheckCircle2, Info, ChevronRight, XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExecutiveDashboardProps {
  combinedInsights: CombinedInsights | null;
  onUpdateQueueItemStatus: (id: string, status: 'Approved' | 'Flagged' | 'Dismissed', notes: string) => void;
}

export default function ExecutiveDashboard({
  combinedInsights,
  onUpdateQueueItemStatus
}: ExecutiveDashboardProps) {
  const [localNotes, setLocalNotes] = useState<Record<string, string>>({});
  const [selectedReviewItem, setSelectedReviewItem] = useState<CombinedInsights['humanReviewQueue'][0] | null>(null);

  const getAgentTag = (id: AgentId) => {
    switch (id) {
      case 'insight':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
            🧠 INSIGHT
          </span>
        );
      case 'monitor':
        return (
          <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
            🖥️ MONITOR
          </span>
        );
      case 'triage':
        return (
          <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
            📨 TRIAGE
          </span>
        );
      case 'analytics':
        return (
          <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 border border-indigo-200 px-2 py-0.5 rounded text-[9px] font-mono font-bold">
            📊 ANALYTICS
          </span>
        );
    }
  };

  if (!combinedInsights) {
    return (
      <div className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm text-center">
        <p className="text-xs text-slate-500 font-semibold mb-1">No Combined Analytics Synthesized</p>
        <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
          Please run multi-agent analysis on an uploaded clinical dataset to generate cross-agent insights, contradictions, and Human Review queues.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6" id="executive-synthesis-dashboard">
      
      {/* Notice of AI limits and medical liability */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 border border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="flex gap-3">
          <ShieldAlert className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-sans text-xs font-bold text-teal-300 mb-0.5">
              Medical Decision & HIPAA Compliance Advisory
            </h4>
            <p className="text-[11px] text-slate-300 leading-normal max-w-3xl">
              These outputs represent <strong>AI-generated clinical insights & risk priorities</strong> compiled from patient feedback survey comments. They do not constitute official clinical diagnoses, treatment recommendations, legal liability filings, or independent human compliance determinations. Human review and clinical administrative approvals are strictly mandatory prior to finalizing any corrective measures.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-slate-800 px-2 py-1 rounded border border-slate-700 text-slate-400 whitespace-nowrap self-start md:self-auto font-bold uppercase tracking-wider">
          AI Oversight Required
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT COLUMN: Combined Findings & Contradictions (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          
          {/* SECTION 1: Shared Findings (Supported by Multiple Agents) */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-sans text-xs font-bold text-slate-800 leading-tight">
                Consensus Shared Findings (Multi-Agent Verified)
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Overlapping concerns verified across different agent layers</p>
            </div>

            <div className="flex flex-col gap-3">
              {combinedInsights.findingsShared.map((find, idx) => (
                <div key={idx} className="border border-slate-150 rounded-lg p-3.5 bg-slate-50/40 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-sans text-xs font-bold text-slate-800 leading-snug">{find.title}</h4>
                    <div className="flex gap-1">
                      {find.agentIds.map(id => (
                        <span key={id}>{getAgentTag(id)}</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{find.description}</p>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold font-mono uppercase mt-1">
                    <span className="bg-blue-100 text-blue-800 rounded-full w-4 h-4 flex items-center justify-center font-mono text-[9px]">
                      {find.evidenceCount}
                    </span>
                    <span>Supporting records mapped</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: Related Clinical Patterns Mapped */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-sans text-xs font-bold text-slate-800">Identified Health Equity & Access Patterns</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Synthesized trends relating to vulnerable or protected classes</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {combinedInsights.patternsDetected.map((pat, idx) => (
                <div key={idx} className="border border-slate-200/60 rounded-lg p-3.5 bg-white flex flex-col gap-2 border-l-4 border-l-teal-600 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold font-mono ${
                      pat.riskLevel === 'High' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {pat.riskLevel} Risk
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 font-bold">MAPPED PATTERN</span>
                  </div>
                  <h4 className="font-sans text-xs font-bold text-slate-800 leading-tight">{pat.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-1">{pat.description}</p>
                  <div className="text-[10px] text-slate-400 font-bold border-t border-slate-100 pt-2 flex flex-wrap gap-1">
                    <span>Analyzed by:</span>
                    {pat.agentsReporting.map((ag, i) => (
                      <span key={i} className="text-slate-600 font-semibold underline">{ag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: Conflicting Interpretations */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-sans text-xs font-bold text-slate-800">
                Disciplinary Contradictions & Logic Mismatches
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Areas where agent methodologies produced conflicting evaluations</p>
            </div>

            <div className="flex flex-col gap-3">
              {combinedInsights.conflictingFindings.map((conf, idx) => (
                <div key={idx} className="border border-amber-200/60 rounded-lg p-4 bg-amber-50/10 flex flex-col gap-3">
                  <div>
                    <h4 className="font-sans text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      {conf.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed italic">
                      "{conf.description}"
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-amber-100 pt-3 text-[11px] leading-relaxed">
                    <div className="bg-white border border-amber-100 rounded-lg p-2.5">
                      <span className="font-bold text-amber-800 uppercase text-[9px] font-mono">Contradiction:</span>
                      <p className="text-slate-600 mt-0.5">{conf.conflict}</p>
                    </div>
                    <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-2.5">
                      <span className="font-bold text-blue-800 uppercase text-[9px] font-mono">Clinical Reconciliation:</span>
                      <p className="text-slate-700 mt-0.5">{conf.resolution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Human Review Queue & Follow-Ups (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          
          {/* Human Review Queue (Dr. Jane Doe's Checkpoints) */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-sans text-xs font-bold text-slate-800 leading-tight">
                Critical Human Review Queue
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Review items flagged for manual clinical/administrative approval</p>
            </div>

            <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-1">
              {combinedInsights.humanReviewQueue.map((item) => (
                <div 
                  key={item.id} 
                  className={`border rounded-lg p-3 flex flex-col gap-2 transition-all ${
                    item.status === 'Approved' 
                      ? 'border-emerald-200 bg-emerald-50/20' 
                      : item.status === 'Dismissed'
                      ? 'border-slate-200 bg-slate-50/60 opacity-60'
                      : 'border-slate-200/60 bg-slate-50/30'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] font-bold text-slate-400 uppercase">{item.patientId}</span>
                      <h4 className="font-sans text-xs font-bold text-slate-800">{item.patientName}</h4>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                      item.severity === 'Critical' ? 'bg-red-100 text-red-800 animate-pulse' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.severity}
                    </span>
                  </div>

                  <p className="text-[10px] text-slate-600 italic">"{item.comment}"</p>
                  
                  <div className="text-[10px] text-slate-700 font-medium bg-white border border-slate-150 rounded p-2">
                    <strong>Trigger:</strong> {item.reasonForReview}
                  </div>

                  {/* Input notes */}
                  <div className="flex flex-col gap-1.5 mt-1">
                    <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Reviewer Notes:</span>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-[10px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter human audit notes..."
                      value={localNotes[item.id] || item.reviewerNotes || ''}
                      onChange={(e) => setLocalNotes({ ...localNotes, [item.id]: e.target.value })}
                    />
                  </div>

                  {/* Action buttons */}
                  {item.status === 'Pending' ? (
                    <div className="flex gap-2 mt-2 pt-1 border-t border-slate-100">
                      <button
                        onClick={() => {
                          onUpdateQueueItemStatus(item.id, 'Approved', localNotes[item.id] || 'Escalation authorized under human review.');
                        }}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1 rounded text-[10px] font-bold transition-all flex items-center justify-center gap-1 shadow-sm"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Approve Route
                      </button>
                      <button
                        onClick={() => {
                          onUpdateQueueItemStatus(item.id, 'Dismissed', localNotes[item.id] || 'Dismissed under human review.');
                        }}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 py-1 px-2.5 rounded text-[10px] font-bold transition-all"
                      >
                        Dismiss
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-white border border-slate-100 px-2 py-1 rounded">
                      {item.status === 'Approved' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      <span className="truncate">Status: {item.status} - {item.reviewerNotes}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Actions checklist */}
          <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-4">
            <div>
              <h3 className="font-sans text-xs font-bold text-slate-800 leading-tight">
                Quality Follow-Up Guidelines
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Consolidated, task-oriented action roadmap</p>
            </div>

            <div className="flex flex-col gap-2.5">
              {combinedInsights.recommendedNextActions.map((act, idx) => (
                <div key={idx} className="border border-slate-150 rounded-lg p-3 bg-slate-50/50 flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-slate-400 font-bold">OWNER: {act.owner.toUpperCase()}</span>
                    <span className={`px-1 rounded font-bold uppercase border ${
                      act.urgency === 'Immediate' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {act.urgency}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-700 font-semibold leading-relaxed">
                    {act.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
