import Image from "next/image";
import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <div className="landing-page">
      <nav className="navbar glass">
        <div className="logo-container">
          <Image src="/city-healthcare-logo.jpg" alt="City Healthcare Logo" width={40} height={40} className="logo-img" />
          <span className="brand-name">City Healthcare</span>
        </div>
        <div className="nav-links" style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/login" className="btn btn-outline animate-fade-up">Login</Link>
          <Link href="/signup" className="btn btn-primary animate-fade-up">Sign Up</Link>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content animate-fade-up delay-100">
          <h1 className="hero-title">Modern Healthcare Management <br/> <span className="highlight">Reimagined.</span></h1>
          <p className="hero-subtitle">
            Experience the next generation of hospital administration. Streamlined workflows, real-time insights, and premium patient care.
          </p>
          <div className="hero-actions">
            <Link href="/signup" className="btn btn-primary btn-lg">Get Started</Link>
          </div>
        </div>

        <div className="hero-visual animate-fade-up delay-300">
          <div className="visual-circle circle-1"></div>
          <div className="visual-circle circle-2"></div>
          <div className="glass-card mockup-card">
            <div className="mockup-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="mockup-body" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Live Activity</h3>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#27c93f', fontWeight: 600 }}>
                  <span className="pulse-dot" style={{ width: '8px', height: '8px', backgroundColor: '#27c93f', borderRadius: '50%', display: 'inline-block' }}></span>
                  Live
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }} className="animate-fade-up">
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(33, 150, 243, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>New Patient Admission</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>John Doe assigned to Ward A</p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Just now</span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }} className="animate-fade-up delay-100">
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(79, 195, 247, 0.1)', color: 'var(--secondary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Dr. Smith Available</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>Cardiology Dept. accepting walk-ins</p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>2m ago</span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }} className="animate-fade-up delay-200">
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(3, 169, 244, 0.1)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9h-2V7h-2v5H6v2h2v5h2v-5h2v-2z"/></svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Lab Results Ready</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>Patient #4928 blood work processed</p>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>5m ago</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
