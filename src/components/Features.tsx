import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, BarChart3, Users, Globe, Shield, RefreshCw } from 'lucide-react';
import { Card } from './ui/Card';
import { ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const barData = [
  { value: 40, active: false },
  { value: 65, active: false },
  { value: 50, active: false },
  { value: 85, active: true },
  { value: 60, active: false },
  { value: 90, active: true },
  { value: 55, active: false },
];

export const Features: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden px-6">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3"
          >
            Core Infrastructure
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Built for modern engineering workflows.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-zinc-400 mt-4 text-base font-light"
          >
            Powering scalable software with advanced AI reasoning, sub-millisecond database syncing, and global edge delivery.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1: AI Agent Auto-pilot (Large) */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card glowColor="rgba(168, 85, 247, 0.15)" className="h-full flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-6">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-zinc-100 mb-2">
                  AI-Powered Code & Pipeline Execution
                </h3>
                <p className="text-zinc-400 text-sm font-light max-w-md">
                  Instruct the system to execute code compilations, format databases, and deploy resources automatically via natural language queries.
                </p>
              </div>

              {/* Decorative Console Visualizer */}
              <div className="mt-8 rounded-lg border border-zinc-900 bg-zinc-950 p-4 font-mono text-[11px] text-zinc-500 shadow-inner">
                <div className="flex items-center gap-1.5 border-b border-zinc-900 pb-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500/60" />
                  <span className="text-zinc-400">task-automation.sh</span>
                </div>
                <div className="space-y-1">
                  <p className="text-zinc-300">
                    <span className="text-purple-400">aura-cli</span> deploy --service production-api
                  </p>
                  <p className="text-zinc-500">
                    [11:16:04] <span className="text-cyan-400">INFO</span> Analyzing schema migrations...
                  </p>
                  <p className="text-zinc-500">
                    [11:16:05] <span className="text-emerald-400">SUCCESS</span> Found 2 mutations, applying to main cluster
                  </p>
                  <p className="text-purple-300 animate-pulse">
                    &gt; Migrated completed in 244ms
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 2: Analytics Spotlight (Medium) */}
          <motion.div variants={itemVariants}>
            <Card glowColor="rgba(6, 182, 212, 0.15)" className="h-full flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-zinc-100 mb-2">
                  Real-time Analytics
                </h3>
                <p className="text-zinc-400 text-sm font-light">
                  Track user operations and database read/write speeds as they occur with zero dashboard delay.
                </p>
              </div>

              {/* Decorative Recharts Bar Visualizer */}
              <div className="h-24 w-full mt-6 flex items-end">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.active ? '#06b6d4' : '#27272a'}
                          className="transition-all duration-300 hover:fill-purple-500"
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Card 3: Multi-Platform Sync */}
          <motion.div variants={itemVariants}>
            <Card glowColor="rgba(244, 63, 94, 0.15)" className="h-full flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-6">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-zinc-100 mb-2">
                  Bi-Directional Sync
                </h3>
                <p className="text-zinc-400 text-sm font-light">
                  Instantly synchronize state changes across mobile, desktop, and web backends seamlessly.
                </p>
              </div>
              <div className="mt-8 flex justify-center items-center gap-4 py-2">
                <div className="h-12 w-12 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer">
                  <Globe className="h-5 w-5" />
                </div>
                <div className="h-px w-8 bg-zinc-800" />
                <div className="h-10 w-10 rounded-full border border-purple-500/20 bg-purple-500/10 flex items-center justify-center text-purple-400 animate-pulse">
                  <Shield className="h-4 w-4" />
                </div>
                <div className="h-px w-8 bg-zinc-800" />
                <div className="h-12 w-12 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer">
                  <Users className="h-5 w-5" />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 4: Team Collaboration (Large) */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <Card glowColor="rgba(234, 179, 8, 0.15)" className="h-full flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 mb-6">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-zinc-100 mb-2">
                  Collaborative Workspace
                </h3>
                <p className="text-zinc-400 text-sm font-light max-w-md">
                  Coordinate tasks with team members, view code comments, track active developers, and edit configuration variables live on the fly.
                </p>
              </div>

              {/* Decorative Users Bubble list */}
              <div className="mt-6 flex flex-col gap-2 bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80"
                    alt="User"
                    className="h-8 w-8 rounded-full border border-purple-500 object-cover"
                  />
                  <div className="flex-1 text-left">
                    <div className="text-[11px] text-zinc-400 font-semibold">Sarah Jenkins (Project Lead)</div>
                    <div className="text-xs text-zinc-200">Added custom auth webhooks to the database config.</div>
                  </div>
                  <span className="text-[10px] text-zinc-500">Just now</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
