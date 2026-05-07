import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <h1>Build Connections<br />That <em>Actually</em><br />Grow Your Business.</h1>
          <p className="hero-desc">Trusted Network is India's only GST-verified business social platform — where verified entrepreneurs, startups, and professionals connect through trusted referrals and meaningful networking.</p>
          <div className="hero-btns">
            <a href="#" className="btn btn-primary btn-lg">Get Started Free</a>
            <a href="#how" className="btn btn-outline btn-lg">How It Works</a>
            <a href="#download" className="btn btn-gold btn-lg">📱 Download App</a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars">
              <div className="proof-av">RK</div><div className="proof-av">PM</div>
              <div className="proof-av">SJ</div><div className="proof-av">+</div>
            </div>
            <div className="proof-text">
              <strong>Trusted by Business Owners Across India</strong>
              100% GST-verified members. Zero fake profiles.
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="float-card fc-ref">
            <div className="fc-icon">🤝</div>
            <div>
              <div className="fc-label">New Referral Received</div>
              <div className="fc-sub">+45 activity points earned</div>
            </div>
          </div>
          <div className="hero-card-main">
            <div className="hc-top">
              <div className="hc-badge">TN Member</div>
              <div className="hc-verified">GST Verified</div>
            </div>
            <div className="hc-profile">
              <div className="hc-avatar">🧑‍💼</div>
              <div>
                <div className="hc-name">Ocean Softwares</div>
                <div className="hc-role">CEO, Trusted Network</div>
              </div>
            </div>
            <div className="hc-tags">
              <span className="hc-tag">Manufacturing</span>
              <span className="hc-tag">B2B Sales</span>
              <span className="hc-tag">Export</span>
              <span className="hc-tag">Tamil Nadu</span>
            </div>
            <div className="hc-stats">
              <div className="hc-stat"><div className="hc-stat-n">48</div><div className="hc-stat-l">Connections</div></div>
              <div className="hc-stat"><div className="hc-stat-n">12</div><div className="hc-stat-l">Referrals</div></div>
              <div className="hc-stat"><div className="hc-stat-n">840</div><div className="hc-stat-l">Points</div></div>
            </div>
          </div>
          <div className="float-card fc-earn">
            <div className="fc-pts">+120</div>
            <div><div className="fc-lbl">Points this week</div></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
