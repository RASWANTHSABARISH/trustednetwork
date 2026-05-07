import React from 'react';
import Image from 'next/image';

const Download: React.FC = () => {
  return (
    <section id="download">
      <div className="download-wrap">
        <div className="dl-text anim">
          <span className="label">Download the App</span>
          <h2>Your Business Network<br />In Your Pocket.</h2>
          <p>Download the TN mobile app and connect with verified professionals, business owners, and entrepreneurs across your region. Available on iOS and Android.</p>
          <div className="store-btns">
            <a href="#" className="store-btn">
              <span className="store-icon">
                <svg viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 21.8-88.5 21.8-11.4 0-51.1-20.8-82.3-20.1-41.2.6-79.1 23.9-100.3 60.5-42.6 73.7-10.9 183.7 30.4 243.5 20.2 29.1 44.1 61.5 75.7 60.3 30.3-1.2 41.8-19.4 78.4-19.4 36.5 0 47.1 19.4 78.9 18.8 32.3-.6 53.4-29.1 73.4-58.2 23.1-33.6 32.6-66.2 33.1-67.9-.7-.3-64.2-24.7-64.4-98.3zM285.7 83.4c16.1-19.6 27.1-46.9 24.1-74.1-23.4 1-51.4 15.6-68.2 35.1-15 17.5-28.1 45.4-24.6 71.9 26.1 2 52.5-13.4 68.7-32.9z" /></svg>
              </span>
              <div className="store-words"><span className="store-sub">Download on the</span><span className="store-name">App Store</span></div>
            </a>
            <a href="#" className="store-btn">
              <span className="store-icon">
                <svg viewBox="0 0 512 512" fill="currentColor"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" /></svg>
              </span>
              <div className="store-words"><span className="store-sub">Get it on</span><span className="store-name">Google Play</span></div>
            </a>
          </div>
        </div>
        <div className="dl-visual anim anim-d2">
          <Image 
            src="/mockup.png" 
            alt="Trusted Network App Mockup" 
            width={320} 
            height={640} 
            className="app-mockup-img" 
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Download;
