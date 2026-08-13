"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import "../dashboard.css";

const revenueData = [
  { name: 'Jan', revenue: 110000 },
  { name: 'Feb', revenue: 115000 },
  { name: 'Mar', revenue: 122000 },
  { name: 'Apr', revenue: 118000 },
  { name: 'May', revenue: 130000 },
  { name: 'Jun', revenue: 142500 },
];

const patientsData = [
  { name: 'Jan', patients: 250 },
  { name: 'Feb', patients: 280 },
  { name: 'Mar', patients: 310 },
  { name: 'Apr', patients: 290 },
  { name: 'May', patients: 325 },
  { name: 'Jun', patients: 342 },
];

export default function ReportsPage() {
  const handleExport = () => {
    let csvContent = "Month,Revenue (RM),New Patients\n";
    for (let i = 0; i < revenueData.length; i++) {
      csvContent += `${revenueData[i].name},${revenueData[i].revenue},${patientsData[i].patients}\n`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "system_reports_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>System Reports</h1>
        <button className="btn btn-primary" onClick={handleExport}>Export Data</button>
      </div>
      
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Monthly Revenue</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>RM 142,500</p>
          <p style={{ color: '#27c93f', fontSize: '0.875rem', marginTop: '0.5rem' }}>↑ 12% from last month</p>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>New Patients (Monthly)</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>342</p>
          <p style={{ color: '#27c93f', fontSize: '0.875rem', marginTop: '0.5rem' }}>↑ 5% from last month</p>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Avg Patient Satisfaction</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>4.8/5.0</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>Based on 1,204 reviews</p>
        </div>
      </div>
      
      <div className="dashboard-sections" style={{ marginTop: '2rem' }}>
        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Revenue Over Time (H1 2026)</h2>
          <div style={{ width: '100%', height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4285F4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} tickFormatter={(val) => `RM ${val/1000}k`} dx={-10} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value: any) => [`RM ${Number(value).toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4285F4" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h2 className="section-title" style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>New Patient Growth</h2>
          <div style={{ width: '100%', height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dx={-10} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <Tooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="patients" name="New Patients" fill="#1a9134" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}