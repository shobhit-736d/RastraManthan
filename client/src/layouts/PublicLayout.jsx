import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TopUtilityBar from '../components/common/TopUtilityBar';
import BrandHeader from '../components/common/BrandHeader';
import PrimaryNavigation from '../components/common/PrimaryNavigation';
import BreakingNewsTicker from '../components/common/BreakingNewsTicker';
import SearchModal from '../components/common/SearchModal';
import Footer from '../components/common/Footer';
import AdBanner from '../components/common/AdBanner';

const PublicLayout = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-rm-bg text-rm-ink selection:bg-rm-red selection:text-white">
      {/* 1. Utility Top Bar */}
      <TopUtilityBar />

      {/* 2. Brand Header (Masthead) */}
      <BrandHeader onOpenSearch={() => setSearchOpen(true)} />

      {/* 3. Primary Navigation */}
      <PrimaryNavigation />

      {/* 4. Breaking News Ticker */}
      <BreakingNewsTicker />

      {/* Top Header Ad Placement */}
      <div className="max-w-7xl mx-auto px-4 w-full">
        <AdBanner placement="header_top" />
      </div>

      {/* Main Editorial Content Outlet */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        <Outlet />
      </main>

      {/* Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PublicLayout;

