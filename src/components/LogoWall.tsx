import React from 'react';
import { ShieldCheck, Network, Layers, Cpu, Cloud, Database } from 'lucide-react';

export const LogoWall: React.FC = () => {
  const partners = [
    { name: 'SecureNode', icon: ShieldCheck },
    { name: 'Vercel-Sync', icon: Network },
    { name: 'LayerStack', icon: Layers },
    { name: 'CoreProcess', icon: Cpu },
    { name: 'CloudMesh', icon: Cloud },
    { name: 'DbCluster', icon: Database },
  ];

  // Duplicate the array to ensure seamless looping
  const doublePartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-12 border-y border-zinc-900 bg-zinc-950/20 relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
          Trusted by high-growth engineering teams worldwide
        </span>
      </div>

      <div className="flex w-full overflow-hidden relative">
        <div className="flex gap-16 items-center animate-marquee whitespace-nowrap min-w-full">
          {doublePartners.map((partner, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 text-zinc-500 hover:text-zinc-300 transition-colors duration-300 cursor-pointer"
            >
              <partner.icon className="h-5 w-5 text-zinc-500/80 group-hover:text-zinc-300" />
              <span className="font-display font-bold text-lg tracking-tight select-none">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
