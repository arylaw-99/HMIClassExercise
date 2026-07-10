import { Agent, AgentId, TaskConfig } from '../types';
import { Settings, Play, CheckCircle2, ChevronRight, Ban, RefreshCw } from 'lucide-react';

interface AgentConfigProps {
  agents: Agent[];
  taskConfig: TaskConfig;
  onUpdateConfig: (config: TaskConfig) => void;
  onStartAnalysis: () => void;
  onCancelAnalysis: () => void;
  isProcessing: boolean;
}

export default function AgentConfig({
  agents,
  taskConfig,
  onUpdateConfig,
  onStartAnalysis,
  onCancelAnalysis,
  isProcessing
}: AgentConfigProps) {
  const selectedAgents = agents.filter(a => a.status !== 'Idle');

  const handleToggleOption = (agent: 'insight' | 'monitor' | 'triage' | 'analytics', key: string) => {
    const updated = { ...taskConfig };
    if (agent === 'insight') {
      const k = key as keyof typeof taskConfig.insightOptions;
      updated.insightOptions[k] = !updated.insightOptions[k];
    } else if (agent === 'monitor') {
      if (key === 'assessEquity') {
        updated.monitorOptions.assessEquity = !updated.monitorOptions.assessEquity;
      }
    } else if (agent === 'triage') {
      const k = key as keyof typeof taskConfig.triageOptions;
      updated.triageOptions[k] = !updated.triageOptions[k];
    } else if (agent === 'analytics') {
      const k = key as keyof typeof taskConfig.analyticsOptions;
      updated.analyticsOptions[k] = !updated.analyticsOptions[k];
    }
    onUpdateConfig(updated);
  };

  const handleMonitorThresholdChange = (val: 'All' | 'Moderate+' | 'High Only') => {
    const updated = { ...taskConfig };
    updated.monitorOptions.riskThreshold = val;
    onUpdateConfig(updated);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex flex-col">
          <h3 className="font-sans text-md font-bold text-slate-800 flex items-center gap-2">
            ⚙️ Task & Workflow Settings
          </h3>
          <p className="text-[10px] font-mono text-slate-400">Configure Analytical Parameters</p>
        </div>
        <Settings className="w-5 h-5 text-blue-600" />
      </div>

      {selectedAgents.length === 0 ? (
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-5 text-center">
          <p className="text-xs text-slate-500 font-semibold mb-1">No AI Agents Selected</p>
          <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
            Toggle the online switches in the Virtual Offices above to active one or more specialized clinical analysts.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="text-xs font-semibold text-slate-700">
            Selected Agents ({selectedAgents.length}):
          </div>

          <div className="flex flex-col gap-3 max-h-56 overflow-y-auto pr-1">
            {selectedAgents.map(agent => (
              <div key={agent.id} className="border border-slate-200/60 rounded-lg p-3 bg-slate-50/50 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <img src={agent.avatar} className="w-6 h-6 rounded object-cover" alt="" referrerPolicy="no-referrer" />
                  <span className="font-sans text-xs font-bold text-slate-800">{agent.name}</span>
                </div>

                {/* Suboptions based on Agent ID */}
                {agent.id === 'insight' && (
                  <div className="grid grid-cols-2 gap-2 mt-1 pl-8">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.insightOptions.detailedReasoning}
                        onChange={() => handleToggleOption('insight', 'detailedReasoning')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Detailed Reasoning</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.insightOptions.flagSensitivities}
                        onChange={() => handleToggleOption('insight', 'flagSensitivities')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Flag Bias Sensitivities</span>
                    </label>
                  </div>
                )}

                {agent.id === 'monitor' && (
                  <div className="flex flex-col gap-2 mt-1 pl-8">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.monitorOptions.assessEquity}
                        onChange={() => handleToggleOption('monitor', 'assessEquity')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Assess Equity Deficits</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500 font-bold">Severity Threshold:</span>
                      <div className="flex gap-1.5">
                        {(['All', 'Moderate+', 'High Only'] as const).map(lvl => (
                          <button
                            key={lvl}
                            onClick={() => handleMonitorThresholdChange(lvl)}
                            className={`text-[9px] font-bold px-2 py-0.5 rounded border transition-all ${
                              taskConfig.monitorOptions.riskThreshold === lvl
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {agent.id === 'triage' && (
                  <div className="grid grid-cols-2 gap-2 mt-1 pl-8">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.triageOptions.autoEscalateCritical}
                        onChange={() => handleToggleOption('triage', 'autoEscalateCritical')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Auto-Escalate Critical</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.triageOptions.requireReviewForSafety}
                        onChange={() => handleToggleOption('triage', 'requireReviewForSafety')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Safety Review Triggers</span>
                    </label>
                  </div>
                )}

                {agent.id === 'analytics' && (
                  <div className="grid grid-cols-2 gap-2 mt-1 pl-8">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.analyticsOptions.includeAIAgents}
                        onChange={() => handleToggleOption('analytics', 'includeAIAgents')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Recommend AI Agents</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskConfig.analyticsOptions.equityReport}
                        onChange={() => handleToggleOption('analytics', 'equityReport')}
                        className="rounded text-blue-600 border-slate-300 w-3.5 h-3.5 focus:ring-blue-100"
                      />
                      <span className="text-[10px] text-slate-600 font-semibold">Generate Equity Report</span>
                    </label>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Trigger Buttons */}
          <div className="border-t border-slate-100 pt-4 mt-2 flex gap-3">
            {isProcessing ? (
              <button
                onClick={onCancelAnalysis}
                className="w-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 py-3 rounded-xl font-sans text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
              >
                <Ban className="w-4 h-4" /> Cancel Execution
              </button>
            ) : (
              <button
                onClick={onStartAnalysis}
                className="w-full bg-blue-600 text-white hover:bg-blue-700 py-3 rounded-xl font-sans text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md hover:shadow-blue-200"
              >
                <Play className="w-4 h-4 fill-white" /> Run Multi-Agent Analysis
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
