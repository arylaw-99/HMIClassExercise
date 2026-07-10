import { Agent, AgentId } from '../types';
import { PlayCircle, ShieldCheck, CheckCircle2, Loader2, ArrowRight, Activity, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LiveProcessingProps {
  agents: Agent[];
  isProcessing: boolean;
  onCancel: () => void;
}

export default function LiveProcessing({ agents, isProcessing, onCancel }: LiveProcessingProps) {
  const activeAgents = agents.filter(a => a.status !== 'Idle');
  const processingAgents = agents.filter(a => a.status === 'Processing');
  const completedAgents = agents.filter(a => a.status === 'Completed');
  const totalCount = activeAgents.length;

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-5">
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex flex-col">
          <h3 className="font-sans text-md font-bold text-slate-800 flex items-center gap-2">
            ⚡ Live Parallel Processing Studio
          </h3>
          <p className="text-[10px] font-mono text-slate-400">Multi-Agent State Dashboard</p>
        </div>
        <Activity className="w-5 h-5 text-blue-600" />
      </div>

      {/* Shared Activity Overview panel */}
      <div className="grid grid-cols-5 gap-2 bg-slate-50 border border-slate-100 rounded-lg p-3 text-center">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-700">{agents.length}</span>
          <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Total Rooms</span>
        </div>
        <div className="flex flex-col border-l border-slate-200">
          <span className="text-xs font-bold text-slate-500">{agents.filter(a => a.status === 'Idle').length}</span>
          <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Idle</span>
        </div>
        <div className="flex flex-col border-l border-slate-200">
          <span className="text-xs font-bold text-amber-600">{processingAgents.length}</span>
          <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Active</span>
        </div>
        <div className="flex flex-col border-l border-slate-200">
          <span className="text-xs font-bold text-emerald-600">{completedAgents.length}</span>
          <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Done</span>
        </div>
        <div className="flex flex-col border-l border-slate-200">
          <span className="text-xs font-bold text-red-600">{agents.filter(a => a.status === 'Error').length}</span>
          <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Errors</span>
        </div>
      </div>

      {activeAgents.length === 0 ? (
        <div className="text-center py-6 text-slate-400 text-xs font-medium">
          No active analyses are running currently.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {activeAgents.map(agent => {
            const isWorking = agent.status === 'Processing';
            const isDone = agent.status === 'Completed';

            return (
              <div
                key={agent.id}
                className={`border rounded-xl p-4 flex flex-col gap-3 transition-all ${
                  isWorking
                    ? 'border-amber-200 bg-amber-50/10'
                    : isDone
                    ? 'border-emerald-200 bg-emerald-50/10'
                    : 'border-slate-200/60 bg-slate-50/30'
                }`}
              >
                {/* Agent Header Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {isWorking && (
                        <div className="absolute -inset-1 rounded-lg bg-amber-400 opacity-60 blur animate-pulse"></div>
                      )}
                      <img
                        src={agent.avatar}
                        className={`relative w-9 h-9 rounded-lg object-cover border border-slate-200 ${
                          isWorking ? 'animate-[pulse_1.5s_infinite] saturate-110' : ''
                        }`}
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-sans text-xs font-bold text-slate-800 leading-tight">
                        {agent.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono font-medium leading-none mt-0.5">
                        {agent.role}
                      </p>
                    </div>
                  </div>

                  {/* Operational Status Tag */}
                  <div className="flex items-center gap-2">
                    {isWorking ? (
                      <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                        <Loader2 className="w-3 h-3 animate-spin text-amber-700" />
                        Analyzing Step {agent.progress > 70 ? '4/5' : agent.progress > 40 ? '3/5' : '1/2'}
                      </span>
                    ) : isDone ? (
                      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                        Completed Analysis
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border border-slate-200">
                        Queued / Selected
                      </span>
                    )}
                  </div>
                </div>

                {/* Status Messages & Progress bar */}
                <div className="flex flex-col gap-1.5 pl-12">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-sans font-semibold text-slate-700 truncate max-w-xs">
                      {isWorking ? agent.currentStep : isDone ? "All medical guidelines completed successfully." : "Waiting in active execution pool..."}
                    </span>
                    <span className="font-mono text-slate-500 font-bold">{agent.progress}%</span>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        isDone ? 'bg-emerald-500' : 'bg-gradient-to-r from-blue-600 to-teal-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.progress}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>

                  {/* Dynamic remaining stages */}
                  {isWorking && agent.remainingStages && agent.remainingStages.length > 0 && (
                    <div className="flex flex-col gap-1 mt-2 border-t border-slate-100 pt-2">
                      <span className="text-[9px] font-mono uppercase text-slate-400 font-bold">Remaining Workloads:</span>
                      <div className="flex flex-col gap-1 pl-1">
                        {agent.remainingStages.map((rem, index) => (
                          <div key={index} className="flex items-center gap-2 text-[10px] text-slate-500">
                            <ArrowRight className="w-3 h-3 text-slate-300" />
                            <span className="truncate">{rem}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Completion preview check */}
                  {isDone && (
                    <div className="mt-1.5 flex items-center gap-1.5 bg-emerald-50/60 border border-emerald-100 rounded px-2 py-1 text-[10px] text-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate font-medium">Validated findings compiled & saved into dashboard tabs.</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
