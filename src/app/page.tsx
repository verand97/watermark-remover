'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import LandingPage from '@/components/LandingPage';
import DashboardView from '@/components/DashboardView';
import VideoEditor from '@/components/VideoEditor';
import HistoryView from '@/components/HistoryView';
import ApiView from '@/components/ApiView';
import PricingView from '@/components/PricingView';
import SettingsView from '@/components/SettingsView';
import Toasts from '@/components/Toasts';

export default function Home() {
  const currentTab = useStore((state) => state.currentTab);

  // Render view depending on the tab
  const renderView = () => {
    switch (currentTab) {
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
        return <DashboardView />;
      case 'projects':
        return <VideoEditor />;
      case 'history':
        return <HistoryView />;
      case 'api':
        return <ApiView />;
      case 'pricing':
        return <PricingView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0B0B0E] text-white">
      {/* Dynamic Global Toast Alert Notifications */}
      <Toasts />

      {/* Global Header Navigation */}
      <Header />

      {/* Main content container */}
      {currentTab === 'landing' ? (
        // For landing page, render it full-width directly
        <main className="grow flex flex-col">{renderView()}</main>
      ) : (
        // For authenticated views, render with Sidebar layout
        <div className="flex grow w-full max-w-7xl mx-auto items-stretch">
          <Sidebar />
          <main className="grow flex flex-col min-w-0 bg-[#0B0B0E]">
            {renderView()}
          </main>
        </div>
      )}
    </div>
  );
}
