import { mockPatients, mockDoctors } from "../../lib/mockData";
import "./dashboard.css";

export default function Dashboard() {
  const totalPatients = mockPatients.length;
  const activeDoctors = mockDoctors.filter(d => d.status === 'Available').length;
  const totalRevenue = (totalPatients * 150).toLocaleString('en-US', { minimumFractionDigits: 2 });
  const todaysAppointments = 24;

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <h1 className="page-title">Hospital Overview</h1>
      
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(33, 150, 243, 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>Total Patients</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--primary)"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{totalPatients}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '0.5rem' }}>Registered in system</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(39, 201, 63, 0.2)', backgroundColor: 'rgba(39, 201, 63, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#1a9134', fontSize: '0.875rem', fontWeight: 500 }}>Today's Appointments</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1a9134"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#1a9134' }}>{todaysAppointments}</p>
            <p style={{ fontSize: '0.75rem', color: '#1a9134', marginTop: '0.5rem' }}>Scheduled for today</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(63, 81, 181, 0.2)', backgroundColor: 'rgba(63, 81, 181, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#3f51b5', fontSize: '0.875rem', fontWeight: 500 }}>Active Doctors</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#3f51b5"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#3f51b5' }}>{activeDoctors}</p>
            <p style={{ fontSize: '0.75rem', color: '#3f51b5', marginTop: '0.5rem' }}>Available staff</p>
          </div>
        </div>

        <div className="card stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', border: '1px solid rgba(255, 152, 0, 0.2)', backgroundColor: 'rgba(255, 152, 0, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <h3 style={{ color: '#b26a00', fontSize: '0.875rem', fontWeight: 500 }}>Total Revenue</h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#b26a00"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#b26a00' }}>RM {totalRevenue}</p>
            <p style={{ fontSize: '0.75rem', color: '#b26a00', marginTop: '0.5rem' }}>From paid invoices</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections" style={{ marginTop: '2rem' }}>
        {/* Appointments Overview */}
        <div className="card" style={{ padding: '2rem' }}>
          <div className="section-header" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Appointments Overview (Next 7 Days)</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Daily breakdown of upcoming appointments</p>
          </div>
          
          <div className="chart-placeholder" style={{ background: 'transparent', height: '250px', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem 0 0 0', borderBottom: '1px solid var(--border-color)', borderLeft: '1px solid var(--border-color)', marginTop: '2rem', position: 'relative' }}>
            {/* Y-axis labels */}
            <div style={{ position: 'absolute', left: '-25px', top: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>2</span>
              <span>1.5</span>
              <span>1</span>
              <span>0.5</span>
              <span>0</span>
            </div>

            {/* Bars */}
            <div style={{ width: '12%', background: '#4285F4', height: '50%', borderRadius: '4px 4px 0 0', marginLeft: '1.5rem' }}></div>
            <div style={{ width: '12%', background: '#4285F4', height: '50%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ width: '12%', background: '#4285F4', height: '100%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ width: '12%', background: '#4285F4', height: '50%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ width: '12%', background: '#4285F4', height: '50%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ width: '12%', height: '0%' }}></div>
            <div style={{ width: '12%', height: '0%' }}></div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', paddingLeft: '1.5rem' }}>
            <span style={{ width: '12%', textAlign: 'center' }}>Fri</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Sat</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Sun</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Mon</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Tue</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Wed</span>
            <span style={{ width: '12%', textAlign: 'center' }}>Thu</span>
          </div>
        </div>

        {/* Appointments by Status */}
        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Appointments by Status</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Overall breakdown of all appointments</p>
          </div>
          
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
            <div style={{ width: '180px', height: '180px', borderRadius: '50%', background: 'conic-gradient(white 0deg 5deg, #27c93f 5deg 120deg, white 120deg 125deg, #ff5f56 125deg 145deg, white 145deg 150deg, #4285F4 150deg 360deg)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '130px', height: '130px', borderRadius: '50%', background: 'white' }}></div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '2rem', fontSize: '0.75rem', fontWeight: 600 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff5f56' }}>
              <div style={{ width: '12px', height: '12px', background: '#ff5f56' }}></div> CANCELLED
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#27c93f' }}>
              <div style={{ width: '12px', height: '12px', background: '#27c93f' }}></div> COMPLETED
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4285F4' }}>
              <div style={{ width: '12px', height: '12px', background: '#4285F4' }}></div> SCHEDULED
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Lists Placeholder */}
      <div className="dashboard-sections" style={{ marginTop: '2rem', gridTemplateColumns: '1fr 1fr' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', color: 'var(--primary)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
            Recently Registered Patients
          </h2>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', color: '#1a9134' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
            Recently Booked Appointments
          </h2>
        </div>
      </div>
    </div>
  );
}
