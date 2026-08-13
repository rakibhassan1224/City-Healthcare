"use client";
import "../../dashboard/dashboard.css";
import { useState } from "react";

const patientRecords = [
  { id: "REC-7782", type: "Discharge Summary", date: "2026-08-10", doctor: "Dr. Sarah Taylor" },
  { id: "REC-7787", type: "Lab Results (Blood Work)", date: "2026-08-14", doctor: "Dr. James Smith" },
];

export default function PatientRecords() {
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Medical Records</h1>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Record ID</th>
              <th>Document Type</th>
              <th>Date Added</th>
              <th>Attending Doctor</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patientRecords.map((record) => (
              <tr key={record.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{record.id}</td>
                <td>{record.type}</td>
                <td>{record.date}</td>
                <td>{record.doctor}</td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setSelectedRecord(record)}>
                    View Document
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedRecord && (
        <div className="modal-overlay" onClick={() => setSelectedRecord(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedRecord.type}</h2>
              <button className="modal-close" onClick={() => setSelectedRecord(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '8px', textAlign: 'center', background: '#f8fafc' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="var(--primary)" style={{ opacity: 0.5, marginBottom: '1rem' }}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                <h3>Official Document</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Added on {selectedRecord.date} by {selectedRecord.doctor}</p>
              </div>
            </div>
            <div className="modal-footer" style={{ marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => alert('Downloading...')}>Download PDF</button>
              <button className="btn btn-primary" onClick={() => setSelectedRecord(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
