import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-zinc-900 py-4">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-2.5 text-left text-base font-semibold text-zinc-100 hover:text-purple-400 transition-colors duration-300 cursor-pointer"
      >
        <span>{question}</span>
        <ChevronDown
          className={`h-4.5 w-4.5 text-zinc-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-purple-400' : ''
          }`}
        />
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-4 pt-1 text-sm text-zinc-400 font-light leading-relaxed text-left">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is Aura and how does it automate tasks?',
      answer: 'Aura is an AI-powered SaaS orchestration platform. Using the scripting console, engineers write declarations in plain English. Aura translates them to system actions, coordinating database synchronization, replica set scaling, and API deployment behind the scenes.',
    },
    {
      question: 'How do you guarantee sub-millisecond sync latency?',
      answer: 'Aura is built on top of low-latency edge storage layers. When databases sync, changes are replicated across a globally distributed network of regional server nodes, ensuring write-propagation occurs almost instantly near your clients.',
    },
    {
      question: 'Can I integrate my existing AWS or GCP databases?',
      answer: 'Yes! Aura integrates natively with standard database drivers. You can configure database keys, cluster hooks, and secure connection paths directly inside our settings pane or via custom API configurations.',
    },
    {
      question: 'Is there a limit on free tier AI executions?',
      answer: 'The Starter plan offers 100 AI executions per month. This includes script evaluations and webhook triggers. If your workload increases, you can easily upgrade to our Professional tier to scale your allocations.',
    },
    {
      question: 'Do you offer custom SLA uptime agreements?',
      answer: 'Yes, our Enterprise tier includes fully customized SLA agreements up to 99.999% uptime, dedicated VPC configurations, and direct Slack/Discord channels with our infrastructure engineers.',
    },
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden px-6">
      
      {/* Ambient background blur */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">FAQ</div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List Accordion */}
        <div className="border-t border-zinc-900 max-w-2xl mx-auto">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
