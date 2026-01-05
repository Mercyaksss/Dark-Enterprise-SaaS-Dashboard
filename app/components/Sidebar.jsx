'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import '../styles/sidebar.scss';

const navItems = [
  { href: '/', label: 'Overview' },
  { href: '/report', label: 'Report' },
  { href: '/lead', label: 'Lead' },
  { href: '/revenue', label: 'Revenue' },
  { href: '/marketing', label: 'Marketing' },
  { href: '/opportunities', label: 'Opportunities' },
  { href: '/task', label: 'Task' },
  { href: '/contacts', label: 'Contacts' },
  { href: '/help-center', label: 'Help Center' },
  { href: '/settings', label: 'Settings' },
];

export default function Sidebar({ isCollapsed, onToggle }) {
  const pathname = usePathname();

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <Logo />
        <button className="collapse-btn mobile-only" onClick={onToggle} aria-label="Toggle sidebar">
          ☰
        </button>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`nav-item ${pathname === item.href ? 'active' : ''}`}
              >
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}