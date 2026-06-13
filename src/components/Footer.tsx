import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import { Button } from './ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubsubscribed(true);
    setEmail('');
    setTimeout(() => setSubsubscribed(false), 3000);
  };

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'AI Automations', href: '#' },
        { name: 'Database Sync', href: '#' },
        { name: 'Global Edge', href: '#' },
        { name: 'Pricing Tiers', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Startup Blog', href: '#' },
        { name: 'Brand Kit', href: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#' },
        { name: 'System Status', href: '#' },
        { name: 'API Reference', href: '#' },
        { name: 'Community Forum', href: '#' },
      ],
    },
  ];

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950/20 pt-20 pb-10 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-12 md:gap-8 pb-16 border-b border-zinc-900">
        
        {/* Left Column: Brand and newsletter */}
        <div className="md:col-span-3 flex flex-col gap-6 text-left">
          <a href="#" className="flex items-center gap-2 group self-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 group-hover:scale-105 transition-transform duration-300">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              AURA<span className="text-purple-500">.</span>
            </span>
          </a>
          <p className="text-sm text-zinc-400 font-light max-w-sm">
            AI-powered SaaS automation for startup clusters and real-time database sync nodes.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-full border border-zinc-800 bg-zinc-950 text-sm text-zinc-300 placeholder-zinc-650 focus:outline-none focus:border-purple-500/50"
            />
            <Button variant="primary" type="submit" size="sm" className="sm:w-auto">
              {subscribed ? 'Subscribed!' : 'Subscribe'}
            </Button>
          </form>
        </div>

        {/* Right Columns: Nav columns */}
        {footerLinks.map((col, idx) => (
          <div key={idx} className="flex flex-col gap-4 text-left">
            <div className="text-xs font-bold text-zinc-300 uppercase tracking-widest">{col.title}</div>
            <div className="flex flex-col gap-2.5">
              {col.links.map((link, lIdx) => (
                <a
                  key={lIdx}
                  href={link.href}
                  className="text-xs text-zinc-500 hover:text-zinc-200 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Footer Row */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
        <span className="text-[11px] text-zinc-650">
          &copy; {new Date().getFullYear()} Aura Inc. All rights reserved.
        </span>

        {/* Social Icons Links */}
        <div className="flex items-center gap-4 text-zinc-500">
          <a
            href="#"
            className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-950 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-800 transition-colors duration-200"
            aria-label="Twitter"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="#"
            className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-950 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-800 transition-colors duration-200"
            aria-label="GitHub"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </a>
          <a
            href="#"
            className="h-8 w-8 rounded-full border border-zinc-900 bg-zinc-950 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-800 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
