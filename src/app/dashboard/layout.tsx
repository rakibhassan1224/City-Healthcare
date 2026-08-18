"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { mockPatients, mockDoctors } from "../../lib/mockData";
import "./dashboard.css";

const mockNotifications = [
  { id: 1, title: "New Appointment Booked", desc: "James Smith booked a Cardiology appointment.", time: "2 mins ago" },
  { id: 2, title: "Invoice Paid", desc: "INV-00921 was successfully paid.", time: "1 hour ago" },
  { id: 3, title: "Lab Results Ready", desc: "Blood test results for Linda Garcia are ready.", time: "3 hours ago" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = () => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    const patients = mockPatients.filter(p => p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query)).map(p => ({ ...p, type: 'Patient' }));
    const doctors = mockDoctors.filter(d => d.name.toLowerCase().includes(query) || d.specialty.toLowerCase().includes(query)).map(d => ({ ...d, type: 'Doctor' }));
    return [...patients, ...doctors].slice(0, 5); // top 5 results
  };

  const handleSearchResultClick = (type: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    if (type === 'Patient') router.push('/dashboard/patients');
    if (type === 'Doctor') router.push('/dashboard/doctors');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <Image src="/city-healthcare-logo.jpg" alt="City Healthcare Logo" width={32} height={32} className="sidebar-logo" />
          <span className="sidebar-brand">City Healthcare</span>
        </div>
        
        <nav className="sidebar-nav" style={{ overflowY: 'auto' }}>
          <Link href="/dashboard" className={`nav-item ${pathname === '/dashboard' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
            Dashboard
          </Link>
          <Link href="/dashboard/patients" className={`nav-item ${pathname === '/dashboard/patients' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
            Patients
          </Link>
          <Link href="/dashboard/appointments" className={`nav-item ${pathname === '/dashboard/appointments' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
            Appointments
          </Link>
          <Link href="/dashboard/laboratory" className={`nav-item ${pathname === '/dashboard/laboratory' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14c-1.66 0-3 1.34-3 3 0 1.31-3.16 7.44-3.16 7.44S4.28 24 5.5 24h13c1.22 0 4.66-4.44 4.66-4.44S20 13.43 20 12.12V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v7zm11-9v7.12c0 .44 1.41 3.25 1.9 4.38h-2.12l-2.44-4h-2.68l-2.44 4H6.1c.49-1.13 1.9-3.94 1.9-4.38V5h10z"/></svg>
            Laboratory
          </Link>
          <Link href="/dashboard/pharmacy" className={`nav-item ${pathname === '/dashboard/pharmacy' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21 5h-2.64l1.14-3.14L17.15 1l-1.46 4H3v2l2 6-2 6v2h18v-2l-2-6 2-6V5zm-5 9H8v-2h8v2z"/></svg>
            Pharmacy
          </Link>
          <Link href="/dashboard/medical-records" className={`nav-item ${pathname === '/dashboard/medical-records' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            Medical Records
          </Link>
          <Link href="/dashboard/billing" className={`nav-item ${pathname === '/dashboard/billing' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
            Billing
          </Link>
          <Link href="/dashboard/reports" className={`nav-item ${pathname === '/dashboard/reports' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
            System Reports
          </Link>
          <Link href="/dashboard/patient-reports" className={`nav-item ${pathname === '/dashboard/patient-reports' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/><path d="M8 14h8v2H8zM8 10h5v2H8z"/></svg>
            Patient Reports
          </Link>
          <Link href="/dashboard/doctors" className={`nav-item ${pathname === '/dashboard/doctors' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>
            Doctors
          </Link>
          <Link href="/dashboard/departments" className={`nav-item ${pathname === '/dashboard/departments' ? 'active' : ''}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>
            Departments
          </Link>
          <div className="sidebar-footer">
          <Link href="/" className="nav-item text-danger" style={{ marginTop: 'auto' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
            Sign out
          </Link>
        </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <div className="search-bar" ref={searchRef} style={{ position: 'relative' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--text-muted)">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search patients, doctors..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
            />
            {isSearchOpen && searchQuery && (
              <div className="dropdown-menu search-dropdown">
                {searchResults().length > 0 ? (
                  searchResults().map((res, i) => (
                    <div key={i} className="dropdown-item" onClick={() => handleSearchResultClick(res.type)}>
                      <div className="dropdown-item-title">{res.name}</div>
                      <div className="dropdown-item-desc">{res.type} • {res.id || (res as any).specialty}</div>
                    </div>
                  ))
                ) : (
                  <div className="dropdown-empty">No results found for "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>

          <div className="header-actions">
            <div className="action-icon" ref={notifRef} onClick={() => setIsNotifOpen(!isNotifOpen)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
              <div className="notification-badge"></div>
              {isNotifOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">Recent Notifications</div>
                  {mockNotifications.map(notif => (
                    <div key={notif.id} className="dropdown-item">
                      <div className="dropdown-item-title">{notif.title}</div>
                      <div className="dropdown-item-desc">{notif.desc}</div>
                      <div className="dropdown-item-desc" style={{ color: 'var(--primary)', marginTop: '0.25rem' }}>{notif.time}</div>
                    </div>
                  ))}
                  <div className="dropdown-item" style={{ textAlign: 'center', color: 'var(--primary)', fontWeight: 600 }}>
                    View All
                  </div>
                </div>
              )}
            </div>
            <Link href="/dashboard/profile" className="user-profile">
              <div className="avatar">A</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Admin User</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Super Admin</span>
              </div>
            </Link>
          </div>
        </header>

        {/* Dashboard Content */}
        {children}
      </main>
    </div>
  );
}
