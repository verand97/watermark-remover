'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { ShieldAlert, User, CreditCard, CheckCircle2 } from 'lucide-react';

export default function SettingsView() {
  const { userTier, addToast } = useStore();

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Profile settings saved', 'success');
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-white">Account Settings</h2>
        <p className="text-xs text-zinc-500 mt-1">Configure profile details, subscriptions, and read service policies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns: Form Fields */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* User profile details */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-neon-purple" />
              Profile Details
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-400">First Name</label>
                  <input
                    type="text"
                    defaultValue="Verand"
                    className="w-full p-2.5 glass-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-400">Last Name</label>
                  <input
                    type="text"
                    defaultValue="Studio"
                    className="w-full p-2.5 glass-input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400">Email Address</label>
                <input
                  type="email"
                  defaultValue="verand@studio.ai"
                  disabled
                  className="w-full p-2.5 glass-input opacity-60 cursor-not-allowed"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-zinc-800 text-white hover:bg-zinc-700 border border-white/5 transition-all cursor-pointer"
              >
                Save Profile
              </button>
            </form>
          </div>

          {/* Billing & Subscriptions */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CreditCard className="w-4.5 h-4.5 text-neon-purple" />
              Subscription & Billing
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center p-3 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <p className="font-semibold text-white">Current Active Tier</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Renews automatically on July 20, 2026</p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-lime-green/20 text-lime-green border border-lime-green/30 font-mono font-bold uppercase text-[10px]">
                  {userTier} Plan
                </span>
              </div>

              {userTier !== 'Free' && (
                <div className="space-y-2">
                  <p className="font-semibold text-zinc-400">Payment Information</p>
                  <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-charcoal text-[11px] text-zinc-400">
                    <span className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-zinc-800 font-mono text-[9px] uppercase">Visa</span>
                      •••• •••• •••• 4820
                    </span>
                    <button 
                      onClick={() => addToast('Opening Payment Gateway...', 'info')}
                      className="text-neon-purple hover:underline cursor-pointer"
                    >
                      Update
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Legal Disclaimer Alert */}
        <div className="space-y-6">
          <div className="glass-panel border border-red-500/20 bg-red-500/5 rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              Copyright & Policy Notice
            </h3>

            <div className="text-xs text-zinc-400 leading-relaxed space-y-3 font-light">
              <p>
                This platform employs advanced AI inpainting models to reconstruct missing sections of video footage. It must <span className="text-white font-semibold">only be used on files that you own or for which you have explicit legal permission</span>.
              </p>
              <p>
                Removing logos, watermarks, or overlays from copyrighted materials without the creator&apos;s permission is a violation of international copyright policies.
              </p>
              <p className="border-t border-red-500/10 pt-3">
                By using this service, you acknowledge and agree that <span className="text-white font-semibold">you assume full legal responsibility</span> for the video content processed through your account.
              </p>
            </div>
          </div>

          {/* Quick FAQ / Info summary */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-lime-green" />
              Compliance Checklist
            </h3>
            <ul className="text-xs text-zinc-400 space-y-2 font-mono text-[10px]">
              <li className="flex items-start gap-1">
                <span className="text-lime-green">✓</span> Own raw camera footage
              </li>
              <li className="flex items-start gap-1">
                <span className="text-lime-green">✓</span> Verified video license
              </li>
              <li className="flex items-start gap-1">
                <span className="text-lime-green">✓</span> Commercial redistribution permission
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
