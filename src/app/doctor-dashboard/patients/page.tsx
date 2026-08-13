"use client";
import "../../dashboard/dashboard.css";
import { mockPatients } from "../../../lib/mockData";
import { useState } from "react";

export default function DoctorPatients() {
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  // Take the first 10 patients for this doctor
  const myPatients = mockPatients.slice(0, 10);

  const filtered = myPatients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Patients</h1>
        <input 
          type="text" 
          placeholder="Search patients..." 
          className="filter-input" 
          style={{ width: '250px' }} 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Age / Gender</th>
              <th>Blood Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{p.id}</td>
                <td style={{ fontWeight: 500 }}>{p.name}</td>
                <td>{p.age} / {p.gender}</td>
                <td>{p.bloodType}</td>
                <td>
                  <span className={`badge ${
                    p.status === 'Discharged' ? 'badge-success' : 
                    p.status === 'Admitted' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setSelectedPatient(p)}>
                    View History
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPatient && (
        <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedPatient.name}'s Medical History</h2>
              <button className="modal-close" onClick={() => setSelectedPatient(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div><strong>ID:</strong> {selectedPatient.id}</div>
                <div><strong>Age:</strong> {selectedPatient.age}</div>
                <div><strong>Gender:</strong> {selectedPatient.gender}</div>
                <div><strong>Blood Type:</strong> {selectedPatient.bloodType}</div>
                <div><strong>Contact:</strong> {selectedPatient.contact}</div>
                <div><strong>Admission:</strong> {selectedPatient.admissionDate}</div>
              </div>
              
              <h3 style={{ marginBottom: '1rem' }}>Recent Visits</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ borderBottom: '1px solid #eee', padding: '0.75rem 0' }}>{selectedPatient.admissionDate} - General Checkup</li>
              </ul>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setSelectedPatient(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
