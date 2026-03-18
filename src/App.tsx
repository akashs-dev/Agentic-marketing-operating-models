/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Palette, 
  Route, 
  Target, 
  Rocket, 
  BarChart3, 
  RefreshCcw, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Cpu,
  Zap,
  Layers,
  Search,
  PenTool,
  Settings,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Step {
  id: string;
  number: string;
  title: string;
  user: string;
  specializedAgent: string;
  mcpTargets: { api: string; action: string }[];
  content: string[];
  approval?: string;
  color: string;
  icon: any;
}

const steps: Step[] = [
  {
    id: 'step1',
    number: 'STEP 01',
    title: 'Business Brief',
    user: 'Business Head',
    specializedAgent: 'Use Case Planning Agent',
    mcpTargets: [
      { api: 'Adobe Analytics', action: 'READ' },
      { api: 'CJA', action: 'READ' },
      { api: 'EDW', action: 'READ' }
    ],
    content: ['Past campaign performance', 'Audience size', 'ROI benchmarks'],
    approval: 'User Review & Approve Brief',
    color: 'bg-red-500',
    icon: LayoutDashboard
  },
  {
    id: 'step2',
    number: 'STEP 02',
    title: 'Audience Strategy',
    user: 'Audience Team',
    specializedAgent: 'Analytics & Segmentation Agent',
    mcpTargets: [
      { api: 'Adobe Analytics', action: 'READ' },
      { api: 'RTCDP Profile', action: 'READ' },
      { api: 'RTCDP Audience', action: 'WRITE' }
    ],
    content: ['Segments: S1 | S2 | S3'],
    approval: 'User Review & Approve Segments',
    color: 'bg-teal-500',
    icon: Users
  },
  {
    id: 'step3',
    number: 'STEP 03',
    title: 'Creative Strategy',
    user: 'Creative Team',
    specializedAgent: 'Insights & Content Agent',
    mcpTargets: [
      { api: 'Adobe Analytics', action: 'READ' },
      { api: 'AEM', action: 'READ' },
      { api: 'DAM', action: 'READ/WRITE' }
    ],
    content: ['Draft Creative + Copy'],
    approval: 'User Approve & Finalize Assets',
    color: 'bg-sky-500',
    icon: Palette
  },
  {
    id: 'step4',
    number: 'STEP 04',
    title: 'Journey Planning',
    user: 'Campaign Strategy Lead',
    specializedAgent: 'Campaign Strategy Agent',
    mcpTargets: [
      { api: 'Adobe Campaign', action: 'READ' },
      { api: 'Campaign Workflow', action: 'WRITE' },
      { api: 'Journey Optimizer', action: 'WRITE' }
    ],
    content: ['Journey Plan: Channels | Cadence | Triggers'],
    approval: 'User Review & Approve Journey',
    color: 'bg-emerald-500',
    icon: Route
  },
  {
    id: 'step5',
    number: 'STEP 05',
    title: 'Personalization',
    user: 'Personalisation Team',
    specializedAgent: 'Insights & Campaign Agent',
    mcpTargets: [
      { api: 'Adobe Analytics/CJA', action: 'READ' },
      { api: 'Adobe Target', action: 'WRITE' }
    ],
    content: ['Experiment Recommendations'],
    approval: 'User Approve & Activate Tests',
    color: 'bg-amber-400',
    icon: Target
  },
  {
    id: 'step6',
    number: 'STEP 06',
    title: 'Campaign Execution',
    user: 'Campaign Operations',
    specializedAgent: 'Campaign Execution Agent',
    mcpTargets: [
      { api: 'Adobe Campaign', action: 'WRITE' },
      { api: 'Journey Optimizer', action: 'REAL-TIME' }
    ],
    content: ['Campaign Live - Customer Journeys Running'],
    color: 'bg-purple-500',
    icon: Rocket
  },
  {
    id: 'step7',
    number: 'STEP 07',
    title: 'Analytics & Insights',
    user: 'Analytics Team',
    specializedAgent: 'Analytics & Insights Agent',
    mcpTargets: [
      { api: 'Adobe Analytics', action: 'READ' },
      { api: 'CJA', action: 'READ' }
    ],
    content: ['Funnel performance', 'Drop-offs', 'Conversion trends'],
    approval: 'User Validate Insights',
    color: 'bg-cyan-500',
    icon: BarChart3
  },
  {
    id: 'step8',
    number: 'STEP 08',
    title: 'Continuous Optimization',
    user: 'All Stakeholders',
    specializedAgent: 'Multi-Agent Optimization Group',
    mcpTargets: [
      { api: 'Adobe APIs', action: 'WRITE updates' }
    ],
    content: ['Segmentation Agent → Refine segments', 'Campaign Agent → Optimize journeys', 'Content Agent → Update creatives'],
    color: 'bg-yellow-400',
    icon: RefreshCcw
  }
];

const adobeApis = [
  { name: 'Adobe Analytics API', desc: 'Behavioral insights' },
  { name: 'CJA API', desc: 'Cross-channel analytics' },
  { name: 'RTCDP API', desc: 'Profile & audience' },
  { name: 'AEM API', desc: 'Content templates' },
  { name: 'DAM API', desc: 'Asset management' },
  { name: 'Campaign API', desc: 'Workflow execution' },
  { name: 'Journey Optimizer', desc: 'Real-time journeys' },
  { name: 'Target API', desc: 'Personalization' }
];

export default function App() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);
  const [approvedSteps, setApprovedSteps] = useState<Set<string>>(new Set());

  const handleApprove = (stepId: string) => {
    const newApproved = new Set(approvedSteps);
    newApproved.add(stepId);
    setApprovedSteps(newApproved);
  };

  const isApproved = (stepId: string) => approvedSteps.has(stepId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 p-4 md:p-8 font-sans text-slate-900">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 text-center relative overflow-hidden">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"
          />
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-3xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-4"
          >
            <Layers className="w-10 h-10 md:w-12 md:h-12" />
            Agentic Personal Loan Campaign
          </motion.h1>
          <p className="text-lg md:text-xl opacity-90 mb-6">
            Multi-Agent Workflow with Adobe Experience Platform Integration
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/30 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Agentic Workspace
            </span>
            <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/30 flex items-center gap-2">
              <RefreshCcw className="w-4 h-4" /> Orchestrator Agent
            </span>
            <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/30 flex items-center gap-2">
              <Database className="w-4 h-4" /> MCP Protocol
            </span>
          </div>
        </header>

        <main className="p-6 md:p-10 bg-slate-50">
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-10 p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
            {steps.map((step) => (
              <div key={step.id} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <div className={`w-3 h-3 rounded-full ${step.color}`} />
                {step.title}
              </div>
            ))}
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-20 gap-y-24 mb-12 relative">
            {steps.map((step, index) => {
              const nextStep = steps[index + 1];
              const approved = isApproved(step.id);
              
              return (
                <div key={step.id} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onMouseEnter={() => setHoveredStep(step.id)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className={`h-full flex flex-col bg-white rounded-2xl p-6 shadow-sm border-l-4 border-slate-200 transition-all duration-300 relative overflow-hidden group hover:shadow-xl hover:-translate-y-1 ${approved ? 'ring-2 ring-emerald-500 ring-offset-2' : ''}`}
                    style={{ borderLeftColor: step.color.replace('bg-', '') }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">{step.number}</span>
                      {approved ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                      ) : (
                        <step.icon className={`w-6 h-6 text-slate-400 group-hover:scale-110 transition-transform`} />
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                    
                    {/* User Interaction Layer */}
                    <div className={`mb-6 p-4 bg-blue-50/50 border rounded-2xl relative transition-colors animate-flow-1 ${step.user === 'Business Head' ? 'border-sky-400 bg-sky-50/50 shadow-sm shadow-sky-100' : 'border-blue-200'}`}>
                      <div className="absolute -top-2 left-4 px-2 bg-blue-600 text-[10px] font-bold text-white rounded uppercase tracking-widest shadow-sm">
                        Agentic Workspace
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/20">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-[10px] text-blue-500 font-bold uppercase tracking-wide">User Profile</div>
                          <div className="text-xs text-blue-800 font-bold">{step.user}</div>
                        </div>
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100">
                          <ArrowRight className="w-3 h-3 text-blue-600 animate-pulse" />
                        </div>
                      </div>
                    </div>

                    {/* Agent Flow Layer */}
                    <div className="space-y-3 mb-6 relative">
                      {/* Flow Line */}
                      <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-blue-100" />

                      {/* Orchestrator */}
                      <div className="relative pl-8 animate-flow-2 py-2 rounded-xl border border-transparent">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-600 border-2 border-white" />
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase mb-1">
                          <RefreshCcw className="w-3 h-3" /> Orchestrator Agent
                        </div>
                        <div className="flex items-center gap-2">
                          <ArrowRight className="w-3 h-3 text-slate-300" />
                          <div className="text-xs font-bold text-slate-700">{step.specializedAgent}</div>
                        </div>
                      </div>

                      {/* MCP -> Adobe API */}
                      <div className="relative pl-8 animate-flow-3 py-2 rounded-xl border border-transparent">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-purple-600 border-2 border-white" />
                        <div className="flex items-center gap-2 text-[10px] font-bold text-purple-600 uppercase mb-2">
                          <Database className="w-3 h-3" /> MCP Protocol
                        </div>
                        <div className="space-y-1.5">
                          {step.mcpTargets.map((target, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-100 p-2 rounded-lg group/api hover:bg-white hover:border-blue-200 transition-colors animate-flow-4">
                              <Zap className="w-3 h-3 text-amber-500" />
                              <div className="flex-1">
                                <div className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-0.5">{target.action}</div>
                                <div className="text-[10px] font-bold text-slate-700">{target.api}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Key Elements:</p>
                      <ul className="space-y-1">
                        {step.content.map((item, idx) => (
                          <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                            <div className="w-1 h-1 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100">
                      {!approved ? (
                        <button
                          onClick={() => handleApprove(step.id)}
                          className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                            index === 0 || isApproved(steps[index - 1].id)
                              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-95'
                              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          }`}
                          disabled={index !== 0 && !isApproved(steps[index - 1].id)}
                        >
                          {step.approval || 'Approve Step'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-sm py-2.5">
                          <CheckCircle2 className="w-5 h-5" />
                          Step Approved
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Arrow to next step */}
                  {nextStep && (
                    <AnimatePresence>
                      {approved && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={`absolute z-10 hidden md:flex items-center justify-center
                            ${(index + 1) % 3 === 0 
                              ? 'md:-bottom-16 md:left-1/2 md:-translate-x-1/2 md:rotate-[150deg]' 
                              : 'md:top-1/2 md:-right-6 md:-translate-y-1/2 md:rotate-0'
                            }`}
                        >
                          <div className="bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                  
                  {/* Mobile/Tablet Arrow */}
                  {nextStep && (
                    <AnimatePresence>
                      {approved && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10 flex md:hidden items-center justify-center"
                        >
                          <div className="bg-emerald-500 text-white p-1.5 rounded-full shadow-lg rotate-90">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          {/* Optimization Loop Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 border-2 border-dashed border-blue-200 relative mb-12"
          >
            <div className="absolute -top-4 left-8 bg-white px-6 py-1.5 rounded-full border-2 border-blue-200 text-blue-600 font-bold flex items-center gap-2">
              <RefreshCcw className="w-4 h-4 animate-spin-slow" />
              Continuous Optimization Loop
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mt-4">
              {[
                { icon: BarChart3, label: 'Analytics Agent', sub: 'READ performance' },
                { icon: RefreshCcw, label: 'Orchestrator', sub: 'Coordinate' },
                { icon: Users, label: 'Segmentation Agent', sub: 'Refine segments' },
                { icon: Target, label: 'Campaign Agent', sub: 'Optimize journeys' },
                { icon: PenTool, label: 'Content Agent', sub: 'Update creatives' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-blue-100">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="font-bold text-slate-800 text-sm mb-1">{item.label}</p>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 bg-blue-100/50 px-2 py-0.5 rounded-full">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-10 flex justify-center">
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-emerald-500 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-3"
              >
                <Activity className="w-5 h-5" />
                Improved Campaign Performance
              </motion.div>
            </div>
          </motion.div>

          {/* Adobe Integration Overview */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Cpu className="w-8 h-8 text-blue-400" />
              MCP Adobe Experience Platform Integration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {adobeApis.map((api, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
                  <div className="text-blue-400 font-bold text-sm mb-1">{api.name}</div>
                  <div className="text-white/60 text-xs">{api.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="mt-12 bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <Settings className="w-7 h-7 text-slate-400" />
              Workflow Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {[
                { title: 'Business Brief', desc: 'Use Case Planning Agent analyzes past performance via Adobe Analytics/CJA' },
                { title: 'Audience Strategy', desc: 'Segmentation Agent creates segments in RTCDP based on behavioral insights' },
                { title: 'Creative Strategy', desc: 'Content Agent drafts assets using AEM/DAM templates' },
                { title: 'Journey Planning', desc: 'Campaign Agent designs multi-channel journeys in Campaign/AJO' },
                { title: 'Personalization', desc: 'Target activities set up for A/B testing' },
                { title: 'Execution', desc: 'Campaign goes live with real-time triggers' },
                { title: 'Analytics', desc: 'Performance monitoring through CJA/Adobe Analytics' },
                { title: 'Optimization', desc: 'Continuous loop of refinement based on insights' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">{item.title}</span>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <footer className="bg-slate-50 border-t border-slate-200 p-8 text-center">
          <p className="text-slate-500 font-medium mb-2">
            🤖 Agentic Workflow with MCP Protocol | Adobe Experience Platform Integration
          </p>
          <p className="text-slate-400 text-sm">
            All steps coordinated through Orchestrator Agent | Real-time API calls via MCP
          </p>
        </footer>
      </motion.div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        @keyframes flow-pulse {
          0%, 100% { border-color: transparent; background-color: transparent; }
          10%, 30% { border-color: rgba(59, 130, 246, 0.4); background-color: rgba(59, 130, 246, 0.05); }
        }

        .animate-flow-1 { animation: flow-pulse 8s infinite; }
        .animate-flow-2 { animation: flow-pulse 8s infinite 2s; }
        .animate-flow-3 { animation: flow-pulse 8s infinite 4s; }
        .animate-flow-4 { animation: flow-pulse 8s infinite 6s; }
      `}</style>
    </div>
  );
}
