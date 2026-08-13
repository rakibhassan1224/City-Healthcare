"use client";
import "../dashboard/dashboard.css";

export default function DoctorDashboard() {
  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <h1 className="page-title">Welcome, Dr. Taylor!</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Here is a summary of your shift today.</p>
      
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(33, 150, 243, 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>Appointments Today</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--primary)"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>8</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '0.5rem' }}>3 completed so far</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(255, 152, 0, 0.2)', backgroundColor: 'rgba(255, 152, 0, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#b26a00', fontSize: '0.875rem', fontWeight: 500 }}>Pending Approvals</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#b26a00"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#b26a00' }}>5</p>
            <p style={{ fontSize: '0.75rem', color: '#b26a00', marginTop: '0.5rem' }}>Prescriptions & Labs</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(39, 201, 63, 0.2)', backgroundColor: 'rgba(39, 201, 63, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#1a9134', fontSize: '0.875rem', fontWeight: 500 }}>Active Patients</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1a9134"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1a9134' }}>42</p>
            <p style={{ fontSize: '0.75rem', color: '#1a9134', marginTop: '0.5rem' }}>Assigned to your ward</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections" style={{ marginTop: '2rem', display: 'block' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <div className="section-header" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Next Immediate Appointment</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Please prepare the patient's chart.</p>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', border: '1px solid rgba(33, 150, 243, 0.2)', backgroundColor: 'rgba(33, 150, 243, 0.02)', borderRadius: '12px', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 600 }}>JD</div>
              <div>
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', color: 'var(--text-primary)' }}>10:30 AM - John Doe</h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  Room 302, Neurology Dept
                </p>
                <p style={{ margin: '0.25rem 0 0 0', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>Reason: Post-surgery follow-up</p>
              </div>
            </div>
            <button className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>Start Session</button>
          </div>
        </div>
      </div>
    </div>
  );
}
