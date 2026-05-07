import React from 'react';

const TrustStrip: React.FC = () => {
  const trustItems = [
    { icon: '🔐', text: '100% GST-Verified', sub: 'Members Only' },
    { icon: '🚫', text: 'Zero Spam', sub: '& Fake Profiles' },
    { icon: '📍', text: 'Location-Based', sub: 'Networking' },
    { icon: '🏆', text: 'Points & Rewards', sub: 'System' },
    { icon: '🌐', text: 'Online & Offline', sub: 'Events' },
  ];

  return (
    <div className="trust-strip">
      <div className="trust-inner">
        {trustItems.map((item, index) => (
          <div key={index} className="trust-item">
            <span className="ti-icon">{item.icon}</span>
            <span><strong>{item.text}</strong> {item.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustStrip;
