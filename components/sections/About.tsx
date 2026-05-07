import React from 'react';

const About: React.FC = () => {
  const shareItems = [
    { label: 'Business Requirements', delay: 'anim-d1' },
    { label: 'Recommendations', delay: 'anim-d2' },
    { label: 'Wins & Milestones', delay: 'anim-d3' },
    { label: 'Success Stories', delay: 'anim-d4' },
    { label: 'Professional Opportunities', delay: 'anim-d5' },
    { label: 'Industry Knowledge', delay: 'anim-d6' },
  ];

  return (
    <section id="about">
      <div className="about-wrap">
        <div className="about-visual anim">
          <div className="av-main">
            <div className="av-logo">TN</div>
            <div className="av-tagline">Trusted Network — India</div>
            <div className="av-pills">
              {[
                'Business Requirements', 'Recommendations', 'Wins & Milestones', 
                'Opportunities', 'Success Stories', 'Industry Knowledge', 
                'Networking Requests', 'Business Contacts'
              ].map((pill, i) => (
                <span key={i} className="av-pill">{pill}</span>
              ))}
            </div>
            <div className="av-stat-row">
              <div className="av-stat"><div className="av-stat-n">100%</div><div className="av-stat-l">Verified</div></div>
              <div className="av-stat"><div className="av-stat-n">2</div><div className="av-stat-l">Max / GST</div></div>
              <div className="av-stat"><div className="av-stat-n">0</div><div className="av-stat-l">Fake Profiles</div></div>
            </div>
          </div>
        </div>

        <div className="about-text">
          <span className="label">About Trusted Network</span>
          <h2>Not a Forum.<br />A <em style={{ color: 'var(--blue)', fontStyle: 'italic' }}>Business Social</em> Platform.</h2>
          <p>Trusted Network (TN) is a GST-verified professional business networking platform that connects entrepreneurs, startups, and professionals through referrals, recommendations, and trusted networking.</p>
          <p>Only verified businesses are allowed inside. Each GST number is limited to two accounts — ensuring every connection you make is with a real, legitimate business professional.</p>
          <p>TN creates a referral economy ecosystem where businesses grow together through trusted introductions and quality opportunities.</p>
          <div className="share-grid">
            {shareItems.map((item, i) => (
              <div key={i} className={`share-item anim ${item.delay}`}>
                <span className="si-dot"></span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
