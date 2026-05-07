import React from 'react';

const Footer: React.FC = () => {
  const footerLinks = {
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'How It Works', href: '#' },
      { name: 'Membership Plans', href: '#' },
      { name: 'Events', href: '#' },
      { name: 'Blog & Business Tips', href: '#' },
      { name: 'Contact Us', href: '#' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms & Conditions', href: '#' },
      { name: 'Refund Policy', href: '#' },
      { name: 'Community Guidelines', href: '#' },
    ],
    Partner: [
      { name: 'Partner With Us', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Download App', href: '#download' },
      { name: 'Start Free Trial', href: '#membership' },
    ],
  };

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="f-logo">
              <div className="logo-mark">TN</div>
              <span className="logo-text">Trusted <span>Network</span></span>
            </div>
            <p>India's GST-verified professional business networking platform — connecting entrepreneurs, startups, and professionals through trusted referrals and recommendations.</p>
            <div className="social-row">
              <a href="#" className="soc-btn">in</a>
              <a href="#" className="soc-btn">𝕏</a>
              <a href="#" className="soc-btn">f</a>
              <a href="#" className="soc-btn">▶</a>
            </div>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-col">
              <h4>{category}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2025 Trusted Network · trustednetwork.in · All rights reserved.</span>
          <div className="fb-links">
            <span>Developed and maintained by <a href="https://oceansoftwares.com" style={{ color: 'var(--accent-lt)', fontWeight: 600, textDecoration: 'none' }}>Ocean Softwares</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
