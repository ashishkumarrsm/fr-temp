import React from 'react';
import { Card } from './ui/Card';
import { Quote, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: "Aura completely transformed how we manage database migrations. We just describe the requirements to the script console, and it provisions nodes automatically in seconds.",
      author: "Marcus Chen",
      role: "Lead DevOps Architect",
      company: "CloudCore",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80",
    },
    {
      quote: "The average sync latency dropped from 220ms to less than 4ms globally. Our developers spend less time fixing synchronization conflicts and more time shipping code.",
      author: "Elena Rostova",
      role: "VP of Engineering",
      company: "LogixLabs",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80",
    },
    {
      quote: "Aura's Bento Grid analytics interface gives us deep visibility. Setting up range allocators is intuitive, and the interactive triggers work flawlessly.",
      author: "Derrick Vance",
      role: "Senior Backend Developer",
      company: "Nodeflow",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden px-6">
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">Customer feedback</div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Approved by developers.
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((r, idx) => (
            <Card
              key={idx}
              glowColor="rgba(255, 255, 255, 0.04)"
              className="flex flex-col justify-between p-6 bg-zinc-950/40 border border-zinc-900"
            >
              <div className="text-left">
                <Quote className="h-6 w-6 text-purple-500/50 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 mt-8 pt-4 border-t border-zinc-900/60">
                <img
                  src={r.avatar}
                  alt={r.author}
                  className="h-10 w-10 rounded-full border border-zinc-800 object-cover"
                />
                <div className="text-left">
                  <div className="text-xs font-bold text-zinc-200">{r.author}</div>
                  <div className="text-[10px] text-zinc-500">
                    {r.role} &middot; <span className="text-zinc-400">{r.company}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
