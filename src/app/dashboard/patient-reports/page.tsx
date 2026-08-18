"use client";
import { useState } from 'react';
import { mockPatients } from '../../../lib/mockData';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import "../dashboard.css";

const generateSampleReports = (count: number) => {
  const types = ['Admissions', 'Performance', 'Discharges', 'Demographics', 'Outpatient', 'Outcomes', 'Billing', 'Lab Results', 'Surgery Logs'];
  const baseDate = new Date('2026-08-01');
  return Array.from({ length: count }, (_, i) => {
    const type = types[i % types.length];
    const date = new Date(baseDate);
    date.setDate(date.getDate() - Math.floor(i * 1.5)); 
    return {
      id: `REP-${String(i + 1).padStart(3, '0')}`,
      title: `${type} Report - Vol ${i + 1}`,
      date: date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      type,
      size: `${(Math.random() * 4 + 1.1).toFixed(1)} MB`
    };
  });
};

const sampleReports = generateSampleReports(100);

export default function PatientReportsPage() {
  const [reportData, setReportData] = useState(mockPatients);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleDownloadSample = (report: any) => {
    const doc = new jsPDF();
    doc.text(`Sample Report: ${report.title}`, 14, 15);
    doc.setFontSize(10);
    doc.text(`Report ID: ${report.id}`, 14, 22);
    doc.text(`Generated Date: ${report.date}`, 14, 28);
    doc.text(`Type: ${report.type}`, 14, 34);
    doc.text(`This is a mock downloaded PDF for the sample report list.`, 14, 45);
    doc.save(`${report.id.toLowerCase()}_export.pdf`);
  };

  const handleGenerateReport = () => {
    // For demonstration, let's just sort the patients by admission date (newest first)
    const sorted = [...mockPatients].sort((a, b) => new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime());
    setReportData(sorted);
    setIsGenerated(true);
  };

  const handleExportCSV = () => {
    if (!isGenerated) {
      alert("Please generate the report first.");
      return;
    }
    
    let csvContent = "Patient ID,Name,Age,Gender,Blood Type,Contact,Status,Admission Date\n";
    for (const patient of reportData) {
      csvContent += `${patient.id},"${patient.name}",${patient.age},${patient.gender},${patient.bloodType},"${patient.contact}",${patient.status},${patient.admissionDate}\n`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "patient_reports_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    if (!isGenerated) {
      alert("Please generate the report first.");
      return;
    }
    
    const doc = new jsPDF();
    doc.text("Patient Treatment Report", 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
    
    const tableColumn = ["Patient ID", "Name", "Age", "Gender", "Blood Type", "Status", "Admission Date"];
    const tableRows: any[] = [];

    reportData.forEach(patient => {
      const patientData = [
        patient.id,
        patient.name,
        patient.age,
        patient.gender,
        patient.bloodType,
        patient.status,
        patient.admissionDate,
      ];
      tableRows.push(patientData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [66, 133, 244] }
    });
    
    doc.save("patient_reports_export.pdf");
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>Patient Reports</h1>
          <p style={{ color: 'var(--text-secondary)' }}>View and export comprehensive reports of patient treatments and admissions.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={handleGenerateReport}>Generate Report</button>
          <button className="btn btn-outline" onClick={handleExportCSV} disabled={!isGenerated}>Export CSV</button>
          <button className="btn btn-primary" onClick={handleExportPDF} disabled={!isGenerated}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            Export PDF
          </button>
        </div>
      </div>
      
      {!isGenerated ? (
        <div style={{ marginTop: '2rem' }}>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Recent Reports</h2>
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', maxHeight: '600px', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {sampleReports.map((report) => (
              <div key={report.id} className="card hover-row" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.75rem', backgroundColor: 'rgba(66, 133, 244, 0.1)', borderRadius: '8px', color: '#4285F4' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </div>
                  <span className="badge" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>{report.type}</span>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{report.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <span>{report.date}</span>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <span>{report.size}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); handleDownloadSample(report); }}>
                      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 className="section-title" style={{ margin: 0 }}>All Patients ({reportData.length})</h2>
            <div className="badge" style={{ backgroundColor: 'rgba(39, 201, 63, 0.1)', color: '#27c93f' }}>Report Ready</div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>ID</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Patient Name</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Age/Gender</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Blood Type</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Status</th>
                  <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Admission Date</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((patient) => (
                  <tr key={patient.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} className="hover-row">
                    <td style={{ padding: '1rem', fontWeight: 500 }}>{patient.id}</td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.875rem' }}>{patient.name.charAt(0)}</div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{patient.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{patient.contact}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{patient.age} / {patient.gender}</td>
                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary)' }}>{patient.bloodType}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge" style={{ 
                        backgroundColor: patient.status === 'Admitted' ? 'rgba(66, 133, 244, 0.1)' : 
                                       patient.status === 'Discharged' ? 'rgba(39, 201, 63, 0.1)' : 
                                       'rgba(244, 180, 0, 0.1)',
                        color: patient.status === 'Admitted' ? '#4285F4' : 
                               patient.status === 'Discharged' ? '#27c93f' : 
                               '#f4b400'
                      }}>
                        {patient.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{patient.admissionDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
