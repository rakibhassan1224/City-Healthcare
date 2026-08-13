"use client";
import "../dashboard/dashboard.css";
import Link from "next/link";

export default function PatientDashboard() {
  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <h1 className="page-title">Welcome back, John!</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Here is a summary of your healthcare journey.</p>
      
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(33, 150, 243, 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>Upcoming Appointments</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--primary)"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>1</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '0.5rem' }}>Next: Dr. Sarah Taylor (Aug 20)</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(39, 201, 63, 0.2)', backgroundColor: 'rgba(39, 201, 63, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#1a9134', fontSize: '0.875rem', fontWeight: 500 }}>Recent Test Results</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1a9134"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1a9134' }}>2</p>
            <p style={{ fontSize: '0.75rem', color: '#1a9134', marginTop: '0.5rem' }}>All normal</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(255, 95, 86, 0.2)', backgroundColor: 'rgba(255, 95, 86, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#d32f2f', fontSize: '0.875rem', fontWeight: 500 }}>Outstanding Bills</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#d32f2f"><path d="M21 4H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12zm-9-2c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0-8c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#d32f2f' }}>RM 150.00</p>
            <p style={{ fontSize: '0.75rem', color: '#d32f2f', marginTop: '0.5rem' }}>Due on Aug 27</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-sections" style={{ marginTop: '2rem' }}>
        
        {/* Health Activity Chart */}
        <div className="card" style={{ padding: '2rem' }}>
          <div className="section-header" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Health Activity Log</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Your visits and checkups over the last 6 months</p>
          </div>
          
          <div className="chart-placeholder" style={{ background: 'transparent', height: '250px', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem 0 0 0', borderBottom: '1px solid var(--border-color)', borderLeft: '1px solid var(--border-color)', marginTop: '2rem', position: 'relative' }}>
            {/* Y-axis labels */}
            <div style={{ position: 'absolute', left: '-25px', top: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>4</span>
              <span>3</span>
              <span>2</span>
              <span>1</span>
              <span>0</span>
            </div>

            {/* Bars */}
            <div style={{ width: '14%', background: '#4285F4', height: '25%', borderRadius: '4px 4px 0 0', marginLeft: '1.5rem', transition: 'height 1s ease' }}></div>
            <div style={{ width: '14%', background: '#4285F4', height: '50%', borderRadius: '4px 4px 0 0', transition: 'height 1s ease' }}></div>
            <div style={{ width: '14%', background: '#4285F4', height: '25%', borderRadius: '4px 4px 0 0', transition: 'height 1s ease' }}></div>
            <div style={{ width: '14%', background: '#4285F4', height: '75%', borderRadius: '4px 4px 0 0', transition: 'height 1s ease' }}></div>
            <div style={{ width: '14%', background: '#4285F4', height: '0%', borderRadius: '4px 4px 0 0', transition: 'height 1s ease' }}></div>
            <div style={{ width: '14%', background: '#4285F4', height: '25%', borderRadius: '4px 4px 0 0', transition: 'height 1s ease' }}></div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', paddingLeft: '1.5rem' }}>
            <span style={{ width: '14%', textAlign: 'center' }}>Mar</span>
            <span style={{ width: '14%', textAlign: 'center' }}>Apr</span>
            <span style={{ width: '14%', textAlign: 'center' }}>May</span>
            <span style={{ width: '14%', textAlign: 'center' }}>Jun</span>
            <span style={{ width: '14%', textAlign: 'center' }}>Jul</span>
            <span style={{ width: '14%', textAlign: 'center' }}>Aug</span>
          </div>
        </div>

        {/* Quick Actions & Vitals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Link href="/patient-dashboard/appointments" className="btn btn-primary" style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                Book New Appointment
              </Link>
              <Link href="/patient-dashboard/billing" className="btn btn-outline" style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
                Pay Outstanding Bills
              </Link>
            </div>
          </div>

          <div className="card" style={{ padding: '2rem', flex: 1 }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>Recent Vitals</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#e91e63"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  Blood Pressure
                </span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>120/80 mmHg</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#ff9800"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
                  Heart Rate
                </span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>72 bpm</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#00bcd4"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                  Weight
                </span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>75 kg</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#9c27b0"><path d="M13 6.99h3L12 3 8 6.99h3v10.02H8L12 21l4-3.99h-3z"/></svg>
                  Height
                </span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>180 cm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
