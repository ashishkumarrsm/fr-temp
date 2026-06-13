import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, HardDrive } from 'lucide-react';

export const MetricSpotlight: React.FC = () => {
  const metrics = [
    { value: '99.99%', label: 'Guaranteed SLA Uptime', desc: 'Enterprise-grade edge reliability.' },
    { value: '1.2M', label: 'Actions Executed / Sec', desc: 'Highly optimized runtime engine.' },
    { value: '<5ms', label: 'Average Sync Latency', desc: 'Sub-millisecond data replication.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden px-6">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-purple-500/10 blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text and Counters */}
        <div className="flex flex-col gap-8 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3 block">
              Performance spotlight
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Scale without boundaries.
            </h2>
            <p className="text-zinc-400 mt-4 text-base font-light max-w-xl">
              Aura handles complex tasks, triggers integrations, and runs data sync pipelines at edge nodes globally with unmatched reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-zinc-900">
            {metrics.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col gap-1"
              >
                <div className="text-3xl font-display font-extrabold text-white bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  {m.value}
                </div>
                <div className="text-xs font-semibold text-zinc-300 mt-1">{m.label}</div>
                <div className="text-[11px] text-zinc-500 font-light mt-0.5">{m.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: High-Fidelity UI Graphic */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative border border-zinc-800 bg-zinc-950/40 p-6 rounded-2xl backdrop-blur-xl flex flex-col gap-6"
        >
          {/* Top light beam */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          
          <div className="flex justify-between items-center pb-4 border-b border-zinc-900">
            <span className="text-xs font-bold text-zinc-300 font-mono">cluster-manager --v2</span>
            <span className="px-2 py-0.5 text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded">
              SYNCED
            </span>
          </div>

          {/* Micro elements */}
          {[
            { label: 'Database Replication Node', desc: 'Active in 24 regions globally', icon: HardDrive, val: '8ms ago' },
            { label: 'AI Worker Engine Thread', desc: 'Optimizing resource provisioning', icon: Zap, val: 'Running' },
            { label: 'Security Firewall Audit', desc: '0 system vulnerabilities found', icon: ShieldCheck, val: 'Validated' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border border-zinc-900/60 bg-zinc-950/60 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-purple-400">
                  <item.icon className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-zinc-200">{item.label}</div>
                  <div className="text-[10px] text-zinc-500">{item.desc}</div>
                </div>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                {item.val}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
