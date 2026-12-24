'use client';

import Image from 'next/image';

const buttonStyle = {
  backgroundColor: '#EE00A7',
  color: 'white',
  padding: '0.5rem 3.5rem',
  borderRadius: '0.5rem',
  textDecoration: 'none' as const,
  fontSize: '6.5rem',
  fontWeight: 'bold' as const,
  textAlign: 'center' as const,
  letterSpacing: '0.1em',
  boxShadow: '-8px 8px 0 #930B6A'
};

export default function Start() {
  return (
    <section>
      <div className="start-section" style={{ backgroundColor: '#224CCA', padding: '2rem 4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0rem' }}>
        <h2 className="start-title" style={{ color: 'white', fontSize: '7rem', textAlign: 'center', margin: 0, marginBottom: '0.5rem' }}>JUMPSTART NOW!</h2>
        <h2 className="start-subhead" style={{ color: 'white', fontSize: '3rem', textAlign: 'center', margin: 0, marginBottom: '0.5rem' }}>Start a workshop today.</h2>
        <div className="start-button-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <Image src="/assets/explanation-diamond.svg" alt="Diamond" width={200} height={200} className="header-character hide-mobile" />
          <a href="https://clubs.hackclub.com/workshops" target="_blank" rel="noopener noreferrer" className="pink-button you-wiggle" style={buttonStyle}>APPLY NOW</a>
          <Image src="/assets/explanation-arcade1.svg" alt="Arcade" width={200} height={200} className="header-character hide-mobile" />
        </div>
        <div className="start-club-card" style={{ backgroundColor: '#101E45', borderRadius: '1.5rem', padding: '2rem 3rem', marginTop: '2.5rem', marginBottom: '1rem', maxWidth: '900px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <h3 className="start-club-title" style={{ color: 'white', fontSize: '3.5rem', lineHeight: '1.1', textAlign: 'center', margin: 0 }}>DON&apos;T RUN A CLUB YET?</h3>
          <p className="start-club-text" style={{ color: 'white', fontSize: '2rem', lineHeight: '1.2', textAlign: 'center', margin: 0 }}>
            Hack Club clubs are student-led coding clubs at schools around the world. Start one at your school, then come back and run Jumpstart with your members!
          </p>
          <a href="https://apply.hackclub.com" target="_blank" rel="noopener noreferrer" className="pink-button start-club-button" style={{ ...buttonStyle, fontSize: '2.5rem', padding: '0.5rem 2rem', letterSpacing: 'normal', boxShadow: '-4px 4px 0 #930B6A', marginTop: '0.5rem' }}>START A CLUB</a>
        </div>
      </div>
    </section>
  );
}
