import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Database, Users, Cpu, ShieldCheck, Activity } from 'lucide-react';
import { Button } from './ui/Button';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for dashboard chart
const chartData = [
  { name: 'Jan', usage: 30 },
  { name: 'Feb', usage: 45 },
  { name: 'Mar', usage: 38 },
  { name: 'Apr', usage: 65 },
  { name: 'May', usage: 59 },
  { name: 'Jun', usage: 85 },
  { name: 'Jul', usage: 98 },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden px-6">
      
      {/* Background Gradients & Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[45%] h-[70%] rounded-full bg-purple-600/30 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-[10%] right-[20%] w-[45%] h-[70%] rounded-full bg-cyan-500/20 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>
      
      {/* Glowing grid pattern background */}
      <div className="absolute inset-0 glow-grid-overlay -z-20 pointer-events-none" />

      {/* Main Content Containers */}
      <div className="w-full max-w-5xl text-center flex flex-col items-center gap-6 z-10">
        
        {/* Floating pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 text-xs font-semibold text-purple-300 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.1)] hover:border-purple-500/50 hover:bg-purple-950/30 transition-all duration-300 cursor-pointer"
        >
          <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-ping" />
          Introducing Aura v2.0 - AI Automations
        </motion.div>

        {/* Catchy Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl"
        >
          Automate Your Business.{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Scale Effortlessly.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed"
        >
          The next-generation AI automation platform that syncs database operations, triggers intelligent actions, and visualizes system scaling in real-time.
        </motion.p>

        {/* Actions Button Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-4"
        >
          <Button variant="primary" size="lg" className="flex items-center gap-2">
            Start Free Trial <ArrowRight className="h-5 w-5" />
          </Button>
          <Button variant="secondary" size="lg" className="flex items-center gap-2">
            <Play className="h-4 w-4 fill-zinc-400 text-zinc-400" /> Watch Demo
          </Button>
        </motion.div>

        {/* Interactive Mock Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.4 }}
          className="w-full mt-16 relative border border-zinc-800/80 rounded-2xl bg-zinc-950/70 p-1.5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] group"
        >
          {/* Card subtle lighting border overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-purple-500/10 via-transparent to-cyan-500/10 opacity-60 pointer-events-none" />

          {/* Top header row bar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-900 bg-zinc-950/50 rounded-t-xl">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="text-xs text-zinc-500 font-mono flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              aura-app-production.cloud
            </div>
            <div className="w-12" /> {/* spacer */}
          </div>

          {/* Main Workspace Frame */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 min-h-[380px]">
            {/* Sidebar Navigation Mock */}
            <div className="hidden md:flex flex-col gap-1 border-r border-zinc-900 pr-4">
              <div className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase mb-2">Workspace</div>
              {[
                { name: 'Analytics', icon: Activity, active: true },
                { name: 'Node Agents', icon: Cpu, active: false },
                { name: 'Databases', icon: Database, active: false },
                { name: 'Team Hub', icon: Users, active: false },
                { name: 'Security Checks', icon: ShieldCheck, active: false },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors duration-200 ${
                    item.active
                      ? 'bg-purple-950/40 text-purple-400 border border-purple-500/15'
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/40'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </div>
              ))}
            </div>

            {/* Middle Analytics Graph */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-zinc-200">System Scaling Index</div>
                  <div className="text-xs text-zinc-500">Resource utilization index (last 6 months)</div>
                </div>
                <div className="text-xs text-purple-400 font-mono bg-purple-950/20 px-2 py-0.5 rounded border border-purple-500/10">
                  +38% growth
                </div>
              </div>
              
              {/* Graphic Chart Wrapper */}
              <div className="h-56 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                      labelStyle={{ color: '#a1a1aa', fontSize: '12px' }}
                      itemStyle={{ color: '#e4e4e7', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="usage" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorUsage)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Activity Column */}
            <div className="flex flex-col gap-3 bg-zinc-950/40 border border-zinc-900/60 p-3 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Live Deployments</span>
                <span className="h-2 w-2 rounded-full bg-purple-500 animate-ping" />
              </div>
              <div className="flex flex-col gap-2 overflow-hidden max-h-[260px] text-left">
                {[
                  { title: 'Server trigger database sync', time: '1s ago', status: 'Success' },
                  { title: 'AI agent resolved log warnings', time: '12s ago', status: 'Info' },
                  { title: 'Scaled Kubernetes replica set', time: '2m ago', status: 'Scaling' },
                  { title: 'Cron job run backup finished', time: '15m ago', status: 'Success' },
                ].map((log, i) => (
                  <div key={i} className="p-2 border border-zinc-900 bg-zinc-950/60 rounded-lg flex flex-col gap-1 transition-all duration-300 hover:border-zinc-800">
                    <div className="flex justify-between items-center text-[10px] text-zinc-500">
                      <span className="font-mono">{log.time}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wide uppercase ${
                        log.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        log.status === 'Scaling' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                        'bg-zinc-800 text-zinc-400'
                      }`}>
                        {log.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-300 font-medium truncate">{log.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
