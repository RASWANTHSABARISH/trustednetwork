import React from 'react';

const Membership: React.FC = () => {
  const plans = [
    {
      tier: 'Startup Plan',
      name: 'Starter',
      desc: 'Ideal for new entrepreneurs and small businesses starting their networking journey inside TN.',
      features: ['Limited profile connections', 'Limited activity posts', 'Basic networking access', 'Trial access included'],
      btnText: 'Get Started',
      variant: 'outline',
      delay: 'anim-d1',
    },
    {
      tier: 'Advanced Plan',
      name: 'Advanced',
      desc: 'Designed for growing businesses seeking more visibility and networking opportunities.',
      features: ['Increased networking limits', 'More daily activity access', 'Higher profile reach', 'Better visibility inside TN'],
      btnText: 'Choose Advanced',
      variant: 'gold',
      highlight: true,
      badge: 'Most Popular',
      delay: 'anim-d2',
    },
    {
      tier: 'Business Plan',
      name: 'Business',
      desc: 'Perfect for serious professionals and companies focused on maximum networking growth.',
      features: ['Maximum networking access', 'Premium visibility', 'Advanced recommendation tools', 'Full business networking suite'],
      btnText: 'Go Business',
      variant: 'primary',
      delay: 'anim-d3',
    },
  ];

  return (
    <section id="membership">
      <div className="membership-wrap">
        <div className="s-center">
          <span className="label">Membership Plans</span>
          <h2>Choose Your Path<br />to Business Growth</h2>
          <p className="s-sub">Flexible plans designed for every stage of your networking journey. Start free and scale as you grow.</p>
        </div>
        <div className="plans-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`plan-card ${plan.highlight ? 'highlight' : ''} anim ${plan.delay}`}>
              {plan.badge && <div className="plan-badge">{plan.badge}</div>}
              <div className="plan-tier">{plan.tier}</div>
              <div className="plan-name">{plan.name}</div>
              <div className="plan-desc">{plan.desc}</div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="pf-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="plan-cta">
                <a href="#" className={`btn btn-${plan.variant}`} style={{ width: '100%', justifyContent: 'center' }}>
                  {plan.btnText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
