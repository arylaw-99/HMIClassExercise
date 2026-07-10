import { useState } from 'react';
import { Agent, AgentId } from '../types';
import { Brain, Monitor, Mail, BarChart3, Info, Eye, CheckCircle2, AlertTriangle, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VirtualOfficeProps {
  agents: Agent[];
  onToggleAgent: (id: AgentId) => void;
  onOpenAgentWorkspace: (id: AgentId) => void;
}

export default function VirtualOffice({ agents, onToggleAgent, onOpenAgentWorkspace }: VirtualOfficeProps) {
  const [selectedCapabilityAgent, setSelectedCapabilityAgent] = useState<Agent | null>(null);

  const getAgentIcon = (id: AgentId) => {
    switch (id) {
      case 'insight':
        return <Brain className="w-5 h-5 text-teal-600" />;
      case 'monitor':
        return <Monitor className="w-5 h-5 text-teal-600" />;
      case 'triage':
        return <Mail className="w-5 h-5 text-teal-600" />;
      case 'analytics':
        return <BarChart3 className="w-5 h-5 text-teal-600" />;
    }
  };

  const getStatusColor = (status: Agent['status']) => {
    switch (status) {
      case 'Idle':
        return 'text-slate-500 bg-slate-50 border-slate-200/50';
      case 'Selected':
        return 'text-blue-600 bg-blue-50 border-blue-200/50 font-semibold';
      case 'Processing':
        return 'text-amber-700 bg-amber-50 border-amber-200/50 font-semibold';
      case 'Completed':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200/50 font-semibold';
      case 'Error':
        return 'text-red-700 bg-red-50 border-red-200/50 font-semibold';
    }
  };

  return (
    <div className="flex flex-col gap-6" id="virtual-office-section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="font-sans text-md font-bold text-slate-800 flex items-center gap-2">
          🏢 Clinic Agent Virtual Offices
        </h3>
        <span className="text-[11px] font-mono bg-slate-100 px-2.5 py-1 rounded-full text-slate-600 font-medium">
          4 Specialized Rooms
        </span>
      </div>

      {/* Grid of Agent Rooms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {agents.map((agent) => {
          const isProcessing = agent.status === 'Processing';
          const isSelected = agent.status !== 'Idle';

          return (
            <div
              key={agent.id}
              id={`agent-room-${agent.id}`}
              className={`group flex flex-col bg-white rounded-xl border p-5 shadow-sm hover:translate-y-[-2px] transition-all duration-300 ${
                isSelected 
                  ? 'border-blue-400 ring-2 ring-blue-50/50 bg-slate-50/10' 
                  : 'border-slate-200/60'
              }`}
            >
              {/* Card Header (Avatar & Toggle Switch) */}
              <div className="flex justify-between items-start mb-4">
                {/* Clickable Avatar Room */}
                <div 
                  className="relative cursor-pointer group"
                  onClick={() => onOpenAgentWorkspace(agent.id)}
                  title="Click to open Agent workspace"
                >
                  <div className="relative">
                    {/* Animated Glow effect around the avatar during processing */}
                    {isProcessing && (
                      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 opacity-75 blur-md animate-pulse"></div>
                    )}
                    
                    <img
                      alt={`${agent.name} Avatar`}
                      className={`relative w-16 h-16 rounded-xl object-cover ring-2 ring-white shadow-md transition-all duration-500 ${
                        isProcessing 
                          ? 'scale-105 filter saturate-110 border-blue-500 animate-[bounce_2s_infinite]' 
                          : 'group-hover:scale-105'
                      }`}
                      src={agent.avatar}
                      referrerPolicy="no-referrer"
                    />

                    {/* Status dot overlay */}
                    <div 
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center ${
                        isProcessing ? 'bg-amber-500 animate-ping' : isSelected ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    />
                    {isProcessing && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white bg-amber-500 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Switch Control */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    {agent.status === 'Idle' ? 'OFFLINE' : 'ONLINE'}
                  </span>
                  <button
                    onClick={() => onToggleAgent(agent.id)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      agent.status !== 'Idle' ? 'bg-teal-600' : 'bg-slate-200'
                    }`}
                    id={`toggle-agent-${agent.id}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        agent.status !== 'Idle' ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Title & Clickable Capability */}
              <div className="flex-1">
                <div 
                  className="flex items-center gap-2 mb-1.5 cursor-pointer group/title"
                  onClick={() => onOpenAgentWorkspace(agent.id)}
                >
                  <h4 className="font-sans text-sm font-bold text-slate-800 group-hover/title:text-blue-600 transition-colors">
                    {agent.name}
                  </h4>
                  {getAgentIcon(agent.id)}
                </div>
                <p className="font-sans text-[11px] text-slate-500 leading-normal mb-4 font-medium">
                  {agent.role}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 h-10 overflow-hidden text-ellipsis">
                  {agent.description}
                </p>
              </div>

              {/* Progress Bar (Visible during processing) */}
              {isProcessing && (
                <div className="w-full bg-slate-100 rounded-full h-1.5 mb-4 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-blue-600 to-teal-500 h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${agent.progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}

              {/* Card Footer (Status Indicator & Capabilities Button) */}
              <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-auto">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border ${getStatusColor(
                    agent.status
                  )}`}
                >
                  {isProcessing ? `Processing ${agent.progress}%` : `Status: ${agent.status}`}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCapabilityAgent(agent)}
                    className="text-[11px] text-slate-400 hover:text-slate-600 font-semibold flex items-center gap-1.5 transition-colors"
                    title="View Capabilities & Instructions"
                  >
                    <Info className="w-3.5 h-3.5" />
                    Capabilities
                  </button>
                  <button
                    onClick={() => onOpenAgentWorkspace(agent.id)}
                    className="text-[11px] text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 transition-colors"
                  >
                    Workspace <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Capabilities Details Modal */}
      <AnimatePresence>
        {selectedCapabilityAgent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-gradient-to-br from-blue-600 to-teal-600 p-5 text-white relative">
                <button
                  onClick={() => setSelectedCapabilityAgent(null)}
                  className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-xs font-bold transition-all"
                >
                  ✕
                </button>
                <div className="flex items-center gap-4.5">
                  <img
                    alt={selectedCapabilityAgent.name}
                    className="w-14 h-14 rounded-lg object-cover border-2 border-white/50"
                    src={selectedCapabilityAgent.avatar}
                  />
                  <div>
                    <h4 className="font-sans text-md font-bold leading-tight">
                      {selectedCapabilityAgent.name}
                    </h4>
                    <p className="text-xs text-white/80 font-mono">
                      {selectedCapabilityAgent.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
                  Core Mandate & Analytical Rules
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  Operates in high-compliance clinical scenarios, executing step-by-step evaluations from authorized feedback. Output is formatted for structured executive consumption.
                </p>

                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
                  Assigned Workspace Functions
                </h5>
                <ul className="flex flex-col gap-2.5 mb-6">
                  {selectedCapabilityAgent.capabilities.map((cap, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    onOpenAgentWorkspace(selectedCapabilityAgent.id);
                    setSelectedCapabilityAgent(null);
                  }}
                  className="w-full bg-slate-900 text-white hover:bg-slate-800 py-2.5 rounded-lg font-sans text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" /> Open Workspace Panel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
