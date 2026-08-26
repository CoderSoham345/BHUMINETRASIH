import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TopHeader } from './TopHeader';
import { Sidebar } from './Sidebar';
import { SihDemoTour } from './SihDemoTour';

export const DesktopLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDarkMode } = useApp();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div
      id="desktop-platform-root"
      className={`w-screen h-screen min-h-screen flex flex-col overflow-hidden transition-colors duration-200 ${
        isDarkMode ? 'bg-zinc-950 text-zinc-100 dark' : 'bg-[#F4F8F5] text-zinc-900'
      }`}
    >
      {/* Top Government Platform Header */}
      <TopHeader onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

      {/* Main Command & Control Stage: Sidebar + Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex shrink-0">
          <Sidebar
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />
        </div>

        {/* Mobile/Tablet Drawer Backdrop */}
        {isMobileSidebarOpen && (
          <div
            id="mobile-sidebar-backdrop"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          />
        )}

        {/* Mobile/Tablet Drawer Sidebar */}
        <div
          id="mobile-sidebar-drawer"
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-zinc-900 shadow-2xl transition-transform duration-300 lg:hidden ${
            isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Sidebar
            isCollapsed={false}
            onToggleCollapse={() => setIsMobileSidebarOpen(false)}
          />
        </div>

        {/* Dynamic Content Canvas */}
        <main
          id="desktop-main-content-canvas"
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8 flex flex-col scroll-smooth"
        >
          <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col">
            {children}
          </div>
        </main>
      </div>

      {/* SIH Evaluator Guided Tour Overlay */}
      <SihDemoTour />
    </div>
  );
};
