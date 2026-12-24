'use client';

import Image from 'next/image';

const linkStyle = { color: 'white', textDecoration: 'underline' };

const policyLinks = [
  { label: 'Terms & Privacy Policy', href: 'https://hackclub.com/privacy-and-terms' },
  { label: 'Fulfillment Bounty', href: 'https://forms.hackclub.com/bounty' },
  { label: 'Security', href: 'https://security.hackclub.com/' },
];

export default function Footer() {
  return (
    <footer>
      <Image src="/assets/stripe-line.svg" alt="Stripe Line" width={2000} height={100} style={{ width: '100%', height: 'auto' }} />
      <div style={{ backgroundColor: '#071540', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
        <p style={{ color: 'white', textAlign: 'center', margin: 0, fontSize: '2rem' }}>
          Made with &lt;3 by Estella Gu & Freddie
        </p>
        <p style={{ color: 'white', textAlign: 'center', margin: 0, fontSize: '2rem' }}>
          <a href="https://github.com/hackclub/clubs-jumpstart" target="_blank" rel="noopener noreferrer" style={linkStyle}>View this websites code on GitHub!</a>
        </p>
        <p style={{ color: 'white', textAlign: 'center', margin: 0, fontSize: '2rem' }}>
          <a href="https://hackclub.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>Hack Club</a>
        </p>
        <p className="footer-policy-links" style={{ color: 'white', textAlign: 'center', margin: 0, marginTop: '1.5rem', fontSize: '1.4rem', opacity: 0.8, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem 2rem' }}>
          {policyLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{link.label}</a>
          ))}
        </p>
      </div>
    </footer>
  );
}
