'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { Check, Cpu, Star } from 'lucide-react';

export default function PricingView() {
  const { userTier, upgradeTier, addToast } = useStore();

  const plans = [
    {
      id: 'Free' as const,
      name: 'Free Starter',
      price: '$0',
      description: 'Ideal for trial evaluations and basic hobbyist edits.',
      features: [
        '3 Rendered videos / month',
        '720P Maximum export resolution',
        'Standard processing queue speed',
        'Automatic deletion after 24 hrs'
      ],
      cta: 'Current Plan',
      glow: false,
      color: 'border-white/5'
    },
    {
      id: 'Pro' as const,
      name: 'Pro RESTORE',
      price: '$29',
      period: '/mo',
      description: 'Engineered for filmmakers, creators, and editors.',
      features: [
        'Unlimited processing loops',
        'Up to 4K resolution exports',
        'Priority high-speed render queue',
        'Autosaved projects dashboard',
        'Advanced motion restoration models'
      ],
      cta: 'Upgrade to Pro',
      glow: true,
      color: 'border-neon-purple/50 bg-[#1e142c]/20'
    },
    {
      id: 'Business' as const,
      name: 'Enterprise API',
      price: '$99',
      period: '/mo',
      description: 'Designed for production studios, teams, and automation.',
      features: [
        'All features in Pro tier',
        'Full REST API credentials access',
        'Dedicated secure GPU cluster allocation',
        'Up to 5 active team workspaces',
        'SLA 99.9% queue guarantee'
      ],
      cta: 'Deploy Enterprise',
      glow: false,
      color: 'border-lime-green/30 bg-[#16200d]/10'
    }
  ];

  const handleSelect = (tier: 'Free' | 'Pro' | 'Business') => {
    if (userTier === tier) return;
    upgradeTier(tier);
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-neon-purple">
          Simple SaaS Subscription
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Upgrade Your AI Restoration</h2>
        <p className="text-xs text-zinc-400">
          Unlock high-fidelity 4K exports, priority GPU queue channels, and full developer REST API access.
        </p>
      </div>

      {/* Pricing Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
        {plans.map((p) => {
          const isActive = userTier === p.id;
          return (
            <div
              key={p.id}
              className={`glass-panel border rounded-3xl p-6 flex flex-col justify-between relative transition-all duration-300 ${
                p.color
              } ${p.glow ? 'shadow-lg shadow-neon-purple/10' : ''}`}
            >
              {/* Popular flag */}
              {p.glow && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-linear-to-r from-neon-purple to-pink-600 text-[9px] font-bold text-white tracking-wider uppercase flex items-center gap-1">
                  <Star className="w-3 h-3 text-lime-green fill-current" />
                  Most Popular
                </div>
              )}

              {/* Top details */}
              <div className="space-y-4 text-left">
                <div>
                  <h3 className="text-base font-bold text-white">{p.name}</h3>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-normal">{p.description}</p>
                </div>

                <div className="flex items-baseline gap-1 py-2">
                  <span className="text-3xl font-extrabold text-white tracking-tight">{p.price}</span>
                  {p.period && <span className="text-zinc-500 text-xs">{p.period}</span>}
                </div>

                <div className="h-px bg-white/5" />

                {/* Features List */}
                <ul className="space-y-2.5 text-xs text-zinc-400">
                  {p.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-lime-green shrink-0 mt-0.5" />
                      <span className="font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleSelect(p.id)}
                disabled={isActive && p.id === 'Free'}
                className={`w-full py-3 rounded-xl font-bold text-xs mt-6 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-zinc-800 text-zinc-400 border border-white/5 cursor-default'
                    : p.glow
                      ? 'bg-neon-purple text-white hover:opacity-90 neon-glow-purple'
                      : 'bg-white/5 border border-white/10 hover:border-lime-green/30 text-white'
                }`}
              >
                {isActive && p.id !== 'Free' ? (
                  <>
                    <Check className="w-4 h-4 text-lime-green" />
                    Active Plan
                  </>
                ) : (
                  p.cta
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Enterprise CTA bottom banner */}
      <div className="max-w-4xl mx-auto glass-panel border border-white/5 rounded-2xl p-5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left space-y-1">
          <p className="text-xs font-semibold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-lime-green animate-pulse" />
            Looking for Custom Enterprise Infrastructure?
          </p>
          <p className="text-[11px] text-zinc-500">
            Dedicated multi-GPU nodes setups, custom trained inpainting checkpoints, and custom storage integrations.
          </p>
        </div>
        <button 
          onClick={() => addToast('Opening Support Ticket...', 'info')}
          className="px-4 py-2.5 rounded-xl bg-zinc-800 text-white text-xs border border-white/5 hover:border-lime-green/30 transition-all font-bold cursor-pointer whitespace-nowrap"
        >
          Contact Enterprise
        </button>
      </div>
    </div>
  );
}
