import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    { num: '01', title: 'Register Your Account', text: 'Download the TN mobile app and sign up with your mobile number and email via fast OTP verification.', arrow: true, delay: 'anim-d1' },
    { num: '02', title: 'Verify Your Business', text: 'Complete GST verification to activate your business profile and unlock full platform access.', arrow: true, delay: 'anim-d2' },
    { num: '03', title: 'Complete Your Profile', text: 'Add company details, services, networking interests, and referrals required for maximum discoverability.', arrow: false, delay: 'anim-d3' },
    { num: '04', title: 'Connect with Professionals', text: 'Follow and connect with verified business owners relevant to your industry and geographic location.', arrow: true, delay: 'anim-d4' },
    { num: '05', title: 'Share Business Activities', text: 'Post requirements, wins, recommendations, and opportunities to stay visible and active in the community.', arrow: true, delay: 'anim-d5' },
    { num: '06', title: 'Build Relationships', text: 'Exchange recommendations, create trusted opportunities, and build the network that drives real growth.', arrow: false, delay: 'anim-d6' },
  ];

  return (
    <section id="how">
      <div className="how-wrap">
        <div className="s-center">
          <span className="label">How It Works</span>
          <h2>Six Steps to Your<br />Trusted Business Network</h2>
          <p className="s-sub">From registration to meaningful business relationships — the journey is simple, structured, and secure.</p>
        </div>
        <div className="steps-row">
          {steps.map((step, i) => (
            <div key={i} className={`step-cell anim ${step.delay}`}>
              <div className="step-num-badge">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {step.arrow && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
