import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Play, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export const InteractiveDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'editor' | 'resources' | 'pipelines'>('editor');
  
  // Tab 1 (Editor) States
  const [codeText, setCodeText] = useState('// Click "Run Script" to trigger AI pipeline');
  const [editorLog, setEditorLog] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // Tab 2 (Resources) States
  const [cpuUsage, setCpuUsage] = useState(40);
  const [memoryUsage, setMemoryUsage] = useState(55);
  const [networkLoad, setNetworkLoad] = useState(30);

  // Tab 3 (Pipelines) States
  const [pipelines, setPipelines] = useState([
    { id: 1, name: 'Main API Server', location: 'us-east-1', status: 'Active' },
    { id: 2, name: 'Auth Gateway', location: 'eu-west-1', status: 'Active' },
    { id: 3, name: 'AI Reasoning Worker', location: 'ap-south-1', status: 'Idle' },
  ]);

  const handleRunScript = () => {
    if (isRunning) return;
    setIsRunning(true);
    setEditorLog(['[00:01] Initializing Aura compilation...']);
    
    setTimeout(() => {
      setEditorLog(prev => [...prev, '[00:02] Resolving microservices dependencies...']);
    }, 800);

    setTimeout(() => {
      setEditorLog(prev => [...prev, '[00:03] Optimizing bundle configurations...']);
    }, 1600);

    setTimeout(() => {
      setEditorLog(prev => [...prev, '[00:04] AI model validated. Service DEPLOYED successfully!']);
      setIsRunning(false);
    }, 2400);
  };

  const handleTogglePipeline = (id: number) => {
    setPipelines(prev =>
      prev.map(p => {
        if (p.id === id) {
          if (p.status === 'Active') return { ...p, status: 'Idle' };
          if (p.status === 'Idle') {
            // Trigger temporary deploying state
            setTimeout(() => {
              setPipelines(current =>
                current.map(c => (c.id === id ? { ...c, status: 'Active' } : c))
              );
            }, 1500);
            return { ...p, status: 'Deploying' };
          }
        }
        return p;
      })
    );
  };

  const getSystemScore = () => {
    const score = Math.round((cpuUsage + memoryUsage + networkLoad) / 3);
    if (score < 40) return { label: 'Optimal', color: 'text-emerald-400' };
    if (score < 75) return { label: 'Active Load', color: 'text-cyan-400' };
    return { label: 'High Strain', color: 'text-rose-500 animate-pulse' };
  };

  return (
    <section id="workspace" className="py-24 relative overflow-hidden bg-zinc-950/40 border-y border-zinc-900 px-6">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[500px] -z-10 opacity-20 pointer-events-none">
        <div className="absolute inset-0 rounded-full bg-cyan-600/10 blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Live Simulation</div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Try the Aura Workspace.
          </h2>
          <p className="text-zinc-400 mt-4 text-base font-light">
            Interactive playground: adjust nodes, run sample scripts, and view deployment changes instantly.
          </p>
        </div>

        {/* Workspace Frame */}
        <Card className="p-0 overflow-hidden border border-zinc-800/80 bg-zinc-950/70" glow={false}>
          {/* Tab Header Selector */}
          <div className="flex border-b border-zinc-900 bg-zinc-950/50 p-2 gap-2">
            {[
              { id: 'editor', name: 'AI Scripting', icon: Terminal },
              { id: 'resources', name: 'Node Allocator', icon: Cpu },
              { id: 'pipelines', name: 'Cluster Nodes', icon: RefreshCw },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-zinc-900 text-purple-400 border border-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-purple-400' : 'text-zinc-500'}`} />
                {tab.name}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 min-h-[300px]">
            <AnimatePresence mode="wait">
              {activeTab === 'editor' && (
                <motion.div
                  key="editor"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                      Workspace Scripting Console
                    </div>
                    <textarea
                      value={codeText}
                      onChange={e => setCodeText(e.target.value)}
                      placeholder="Type custom orchestration script..."
                      className="w-full h-40 p-4 rounded-xl border border-zinc-900 bg-zinc-950 font-mono text-xs text-zinc-300 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 resize-none"
                    />
                    <Button
                      variant="glow"
                      onClick={handleRunScript}
                      disabled={isRunning}
                      className="w-full sm:w-auto self-start flex items-center gap-2"
                    >
                      <Play className="h-4 w-4 fill-white text-white" />
                      {isRunning ? 'Running Script...' : 'Run Script'}
                    </Button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="text-sm font-semibold text-zinc-400">Execution Output logs</div>
                    <div className="flex-1 min-h-[220px] rounded-xl border border-zinc-900 bg-zinc-950 p-4 font-mono text-xs text-zinc-400 space-y-2.5 shadow-inner">
                      {editorLog.length === 0 ? (
                        <span className="text-zinc-600">// Output logs will render here</span>
                      ) : (
                        editorLog.map((log, i) => (
                          <div key={i} className="flex gap-2 text-left">
                            <span className="text-purple-500/80">&gt;</span>
                            <p>{log}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'resources' && (
                <motion.div
                  key="resources"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <div className="flex flex-col gap-6">
                    <div className="text-sm font-semibold text-zinc-300">Allocate System Capacities</div>
                    
                    {/* CPU Slider */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-mono text-zinc-400">
                        <span>CPU Core Provisioning</span>
                        <span className="text-purple-400">{cpuUsage}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={cpuUsage}
                        onChange={e => setCpuUsage(Number(e.target.value))}
                        className="w-full accent-purple-500 bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Memory Slider */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-mono text-zinc-400">
                        <span>Memory Allocation</span>
                        <span className="text-cyan-400">{memoryUsage} GB</span>
                      </div>
                      <input
                        type="range"
                        min="8"
                        max="128"
                        value={memoryUsage}
                        onChange={e => setMemoryUsage(Number(e.target.value))}
                        className="w-full accent-cyan-500 bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Network Load Slider */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-mono text-zinc-400">
                        <span>Simulated Network Cap</span>
                        <span className="text-rose-400">{networkLoad}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={networkLoad}
                        onChange={e => setNetworkLoad(Number(e.target.value))}
                        className="w-full accent-rose-500 bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center items-center p-6 border border-zinc-900 rounded-xl bg-zinc-950/50">
                    <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                      Cluster Health Status
                    </div>
                    <div className={`text-4xl font-display font-extrabold ${getSystemScore().color}`}>
                      {getSystemScore().label}
                    </div>
                    <p className="text-xs text-zinc-500 mt-3 max-w-[240px] text-center font-light leading-normal">
                      Capacity index updates automatically as resources scale.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'pipelines' && (
                <motion.div
                  key="pipelines"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-4"
                >
                  <div className="text-sm font-semibold text-zinc-300 mb-2">Deploy Cloud Nodes</div>
                  <div className="space-y-3">
                    {pipelines.map(p => (
                      <div
                        key={p.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-zinc-900 bg-zinc-950 rounded-xl gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`h-3 w-3 rounded-full ${
                            p.status === 'Active' ? 'bg-emerald-500' :
                            p.status === 'Deploying' ? 'bg-amber-500 animate-pulse' :
                            'bg-zinc-700'
                          }`} />
                          <div>
                            <div className="text-sm font-semibold text-zinc-200">{p.name}</div>
                            <div className="text-xs text-zinc-500 font-mono">{p.location}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                            p.status === 'Active' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                            p.status === 'Deploying' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                            'bg-zinc-800/80 border-zinc-700/50 text-zinc-500'
                          }`}>
                            {p.status}
                          </span>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleTogglePipeline(p.id)}
                            disabled={p.status === 'Deploying'}
                            className="text-xs"
                          >
                            {p.status === 'Active' ? 'Teardown' : p.status === 'Deploying' ? 'Starting...' : 'Provision'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </section>
  );
};
