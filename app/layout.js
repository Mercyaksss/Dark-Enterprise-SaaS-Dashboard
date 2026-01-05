'use client';
import { useState } from 'react';
import './styles/globals.scss';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';

export default function RootLayout({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <html lang="en">
      <body className="app-body">
        <div className="layout-wrapper">
          <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
          <div className="main-container">
            <TopNavbar onMenuToggle={toggleSidebar} />
            <main className="page-content">
              {children}
            </main>
          </div>
        </div>

        {/* Overlay for mobile when sidebar open */}
        {sidebarCollapsed === false && (
          <div className="mobile-overlay" onClick={toggleSidebar}></div>
        )}
      </body>
    </html>
  );
}