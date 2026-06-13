import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import confetti from 'canvas-confetti';

export const Pricing: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      price: billingPeriod === 'monthly' ? '$0' : '$0',
      period: '/mo',
      desc: 'Great for individual builders.',
      features: [
        'Up to 3 active workspaces',
        '100 AI executions per month',
        'Standard data syncing (1s latency)',
        'Community support channels',
      ],
      cta: 'Start for Free',
      popular: false,
      glowColor: 'rgba(255, 255, 255, 0.03)',
    },
    {
      name: 'Professional',
      price: billingPeriod === 'monthly' ? '$49' : '$39',
      period: '/mo',
      desc: 'Best for scaling startup teams.',
      features: [
        'Unlimited active workspaces',
        '5,000 AI executions per month',
        'Sub-millisecond data replication',
        'Priority support response',
        'Access to regional nodes allocator',
        'Detailed system analytics graphs',
      ],
      cta: 'Get Started Pro',
      popular: true,
      glowColor: 'rgba(168, 85, 247, 0.15)',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'Tailored for scale and compliance.',
      features: [
        'Dedicated server provisioning',
        'Unlimited AI execution requests',
        'Custom SLA guarantees',
        '24/7 dedicated support engineers',
        'SSO and advanced team security',
        'Custom databases webhooks integration',
      ],
      cta: 'Contact Sales',
      popular: false,
      glowColor: 'rgba(6, 182, 212, 0.15)',
    },
  ];

  const handleCtaClick = (planName: string) => {
    if (planName === 'Professional') {
      // Trigger canvas-confetti celebrate!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#06b6d4', '#ec4899'],
      });
    }
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden px-6">
      
      {/* Background gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">Flexible Plans</div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Pricing tailored for scale.
          </h2>
          <p className="text-zinc-400 mt-4 text-base font-light">
            No credit card required to start. Choose a plan that matches your system load.
          </p>

          {/* Toggle switcher */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full border border-zinc-900 bg-zinc-950 mt-10">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                billingPeriod === 'monthly'
                  ? 'bg-zinc-900 text-purple-400 border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                billingPeriod === 'yearly'
                  ? 'bg-zinc-900 text-purple-400 border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Yearly billing <span className="text-emerald-400 font-bold ml-0.5">(-20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              glowColor={plan.glowColor}
              className={`flex flex-col justify-between border-t-2 ${
                plan.popular
                  ? 'border-t-purple-500 bg-zinc-950/80 border-x-zinc-800 border-b-zinc-800 shadow-[0_15px_40px_-10px_rgba(168,85,247,0.2)]'
                  : 'border-t-zinc-800'
              }`}
            >
              {/* Card Header */}
              <div className="text-left">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{plan.name}</span>
                  {plan.popular && (
                    <span className="px-2.5 py-0.5 text-[9px] font-bold tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-full">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-display font-extrabold text-white">{plan.price}</span>
                  <span className="text-sm text-zinc-500 font-light">{plan.period}</span>
                </div>
                <p className="text-xs text-zinc-500 mt-2 font-light">{plan.desc}</p>
                <div className="h-px bg-zinc-900 my-6" />

                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className={`h-4.5 w-4.5 shrink-0 ${plan.popular ? 'text-purple-400' : 'text-zinc-500'}`} />
                      <span className="font-light text-left leading-normal">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  onClick={() => handleCtaClick(plan.name)}
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
