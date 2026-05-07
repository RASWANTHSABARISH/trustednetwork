import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: '🔐',
      title: 'Verified Business Community',
      desc: 'Only GST-verified business owners and professionals can access TN — creating a trusted, spam-free networking environment.',
      delay: 'anim-d1'
    },
    {
      icon: '📱',
      title: 'Business Social Platform',
      desc: 'A dedicated professional social media focused entirely on business growth, collaboration, and meaningful engagement.',
      delay: 'anim-d2'
    },
    {
      icon: '🔁',
      title: 'Referral-Based Growth',
      desc: 'Grow through trusted referrals, quality introductions, and recommendations that build a genuine referral economy.',
      delay: 'anim-d3'
    },
    {
      icon: '📍',
      title: 'Nearby Networking',
      desc: 'Connect with professionals and businesses near you based on location, category, and interests. Build your local circle.',
      delay: 'anim-d4'
    },
    {
      icon: '⭐',
      title: 'Points & Rewards System',
      desc: 'Earn activity points for networking, referrals, community participation, and helping fellow members grow their businesses.',
      delay: 'anim-d5'
    },
    {
      icon: '🌐',
      title: 'Online + Offline Events',
      desc: 'TN combines digital networking with physical business meets, monthly networking events, and regional gatherings.',
      delay: 'anim-d6'
    }
  ];

  return (
    <section id="benefits">
      <div className="benefits-wrap">
        <div className="s-center">
          <span className="label">Key Benefits</span>
          <h2>Why Businesses Choose<br />Trusted Network</h2>
          <p className="s-sub">A complete ecosystem built for verified professionals — combining digital networking with real-world business impact.</p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className={`benefit-card anim ${benefit.delay}`}>
              <div className="bc-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
