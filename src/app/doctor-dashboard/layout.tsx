"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import "../dashboard/dashboard.css"; 

export default function DoctorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <Image src="/city-healthcare-logo.jpg" alt="City Healthcare" width={32} height={32} style={{ borderRadius: '8px' }} />
          <span className="logo-text">Doctor Portal</span>
        </div>

        <nav className="sidebar-nav">
          <Link href="/doctor-dashboard" className={`nav-item ${pathname === '/doctor-dashboard' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
            Overview
          </Link>
          <Link href="/doctor-dashboard/schedule" className={`nav-item ${pathname === '/doctor-dashboard/schedule' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
            My Schedule
          </Link>
          <Link href="/doctor-dashboard/patients" className={`nav-item ${pathname === '/doctor-dashboard/patients' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
            My Patients
          </Link>
          <Link href="/doctor-dashboard/prescriptions" className={`nav-item ${pathname === '/doctor-dashboard/prescriptions' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 15h2v-2h-2v2zm0-4h2V5h-2v6zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
            Prescriptions
          </Link>

          <div className="sidebar-footer">
            <Link href="/" className="nav-item text-danger" style={{ marginTop: 'auto' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
              Sign out
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--text-muted)"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            <input type="text" placeholder="Search patients or appointments..." className="search-input" />
          </div>
          
          <div className="header-actions">
            <div className="action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
              <div className="notification-badge"></div>
            </div>
            <div className="user-profile">
              <div className="avatar" style={{ background: '#03a9f4' }}>D</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Dr. Sarah Taylor</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Neurology</span>
              </div>
            </div>
          </div>
        </header>
        
        {children}
      </main>
    </div>
  );
}
