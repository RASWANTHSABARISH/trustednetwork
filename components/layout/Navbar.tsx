'use client';

import React from 'react';

interface NavbarProps {
  scrolled: boolean;
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, activeSection }) => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'How It Works', href: '#how' },
    { name: 'Plans', href: '#membership' },
    { name: 'Download', href: '#download' },
  ];

  return (
    <nav id="main-nav" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <div className="logo-mark">TN</div>
          <span className="logo-text">Trusted <span>Network</span></span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                style={{ 
                  color: activeSection === link.href.substring(1) ? 'var(--navy)' : '', 
                  fontWeight: activeSection === link.href.substring(1) ? '600' : '' 
                }}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a href="#" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '0.83rem' }}>Log In</a>
          <a href="#" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.83rem' }}>Join Free</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
