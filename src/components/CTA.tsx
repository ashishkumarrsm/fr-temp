import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Button } from './ui/Button';

export const CTA: React.FC = () => {
  return (
    <section className="py-28 relative overflow-hidden px-6">
      
      {/* Background glowing sphere decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-purple-500/10 blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto border border-zinc-850 bg-zinc-950/40 p-12 md:p-16 rounded-3xl backdrop-blur-xl relative overflow-hidden text-center flex flex-col items-center gap-6">
        
        {/* Glow Line Overlay */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
            Secure your node today
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl">
            Unleash the full potential of your system operations.
          </h2>
          <p className="text-zinc-400 text-base font-light max-w-xl">
            Join thousands of developers using Aura to build secure, sub-millisecond databases and automated code sync configurations.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <Button variant="primary" size="lg" className="flex items-center gap-2">
              Get Started Now <ArrowRight className="h-4.5 w-4.5" />
            </Button>
            <Button variant="secondary" size="lg" className="flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5" /> Talk to Developer
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
