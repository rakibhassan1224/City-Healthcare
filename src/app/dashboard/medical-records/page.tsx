"use client";
import { useState } from "react";
import "../dashboard.css";

const initialRecords = [
  { id: "REC-7782", patient: "James Smith", type: "Discharge Summary", date: "2026-08-10", doctor: "Dr. Sarah Taylor" },
  { id: "REC-7783", patient: "Linda Garcia", type: "Surgical Notes", date: "2026-08-11", doctor: "Dr. Michael Brown" },
  { id: "REC-7784", patient: "Robert Johnson", type: "X-Ray Report", date: "2026-08-12", doctor: "Dr. Karen Moore" },
  { id: "REC-7785", patient: "Patricia Miller", type: "Prescription", date: "2026-08-13", doctor: "Dr. David Davis" },
  { id: "REC-7786", patient: "William Wilson", type: "Consultation Notes", date: "2026-08-14", doctor: "Dr. Elizabeth Garcia" },
  { id: "REC-7787", patient: "David Anderson", type: "Lab Results", date: "2026-08-14", doctor: "Dr. James Smith" },
  { id: "REC-7788", patient: "Barbara Thomas", type: "MRI Scan", date: "2026-08-15", doctor: "Dr. Sarah Taylor" },
  { id: "REC-7789", patient: "Richard Jackson", type: "Discharge Summary", date: "2026-08-15", doctor: "Dr. Michael Brown" },
  { id: "REC-7790", patient: "Susan White", type: "Physical Therapy Notes", date: "2026-08-16", doctor: "Dr. Karen Moore" },
  { id: "REC-7791", patient: "Joseph Harris", type: "Prescription", date: "2026-08-16", doctor: "Dr. David Davis" },
  { id: "REC-7792", patient: "Jessica Martin", type: "Consultation Notes", date: "2026-08-17", doctor: "Dr. Elizabeth Garcia" },
  { id: "REC-7793", patient: "Thomas Thompson", type: "CT Scan Report", date: "2026-08-17", doctor: "Dr. James Smith" },
  { id: "REC-7794", patient: "Sarah Garcia", type: "Vaccination Record", date: "2026-08-18", doctor: "Dr. Sarah Taylor" },
  { id: "REC-7795", patient: "Charles Martinez", type: "Surgical Notes", date: "2026-08-18", doctor: "Dr. Michael Brown" },
  { id: "REC-7796", patient: "Karen Robinson", type: "Lab Results", date: "2026-08-19", doctor: "Dr. Karen Moore" },
  { id: "REC-7797", patient: "Christopher Clark", type: "ECG Report", date: "2026-08-19", doctor: "Dr. David Davis" },
  { id: "REC-7798", patient: "Nancy Rodriguez", type: "Discharge Summary", date: "2026-08-20", doctor: "Dr. Elizabeth Garcia" },
  { id: "REC-7799", patient: "Daniel Lewis", type: "Prescription", date: "2026-08-20", doctor: "Dr. James Smith" },
  { id: "REC-7800", patient: "Lisa Lee", type: "X-Ray Report", date: "2026-08-21", doctor: "Dr. Sarah Taylor" },
  { id: "REC-7801", patient: "Paul Walker", type: "Consultation Notes", date: "2026-08-21", doctor: "Dr. Michael Brown" },
];

export default function MedicalrecordsPage() {
  const [records, setRecords] = useState(initialRecords);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [search, setSearch] = useState("");

  const [newRec, setNewRec] = useState({ patient: "", type: "", doctor: "" });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRec.patient || !newRec.type) return;
    const newId = `REC-${7800 + records.length + 1}`;
    setRecords([{
      id: newId,
      patient: newRec.patient,
      type: newRec.type,
      doctor: newRec.doctor || "Unassigned",
      date: new Date().toISOString().split('T')[0]
    }, ...records]);
    setIsUploadOpen(false);
    setNewRec({ patient: "", type: "", doctor: "" });
  };

  const filteredRecords = records.filter(r => 
    r.patient.toLowerCase().includes(search.toLowerCase()) || 
    r.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Medical Records</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Search records..." 
            className="filter-input" 
            style={{ width: '250px' }} 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => setIsUploadOpen(true)}>Upload Record</button>
        </div>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Record ID</th>
              <th>Patient Name</th>
              <th>Document Type</th>
              <th>Date Added</th>
              <th>Attending Doctor</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr key={record.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{record.id}</td>
                <td style={{ fontWeight: 500 }}>{record.patient}</td>
                <td>{record.type}</td>
                <td>{record.date}</td>
                <td>{record.doctor}</td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setSelectedRecord(record)}>
                    View
                  </button>
                </td>
              </tr>
            ))}
            {filteredRecords.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No records found matching "{search}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="modal-overlay" onClick={() => setIsUploadOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Upload Medical Record</h2>
              <button className="modal-close" onClick={() => setIsUploadOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handleUpload}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Patient Name</label>
                  <input required type="text" placeholder="e.g. John Doe" value={newRec.patient} onChange={(e) => setNewRec({...newRec, patient: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Document Type</label>
                  <select required value={newRec.type} onChange={(e) => setNewRec({...newRec, type: e.target.value})}>
                    <option value="">Select Document Type...</option>
                    <option value="Discharge Summary">Discharge Summary</option>
                    <option value="Consultation Notes">Consultation Notes</option>
                    <option value="Lab Results">Lab Results</option>
                    <option value="Prescription">Prescription</option>
                    <option value="X-Ray Report">X-Ray Report</option>
                    <option value="MRI Scan">MRI Scan</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Attending Doctor (Optional)</label>
                  <input type="text" placeholder="e.g. Dr. Sarah Taylor" value={newRec.doctor} onChange={(e) => setNewRec({...newRec, doctor: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Select File</label>
                  <div style={{ border: '2px dashed var(--border-color)', padding: '2rem', textAlign: 'center', borderRadius: '8px', cursor: 'pointer', background: 'var(--surface-color)' }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--primary)" style={{ opacity: 0.5, marginBottom: '0.5rem' }}><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Click to browse or drag and drop file here</p>
                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supports PDF, JPG, PNG (Max 5MB)</p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsUploadOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Upload to Records</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Record Modal */}
      {selectedRecord && (
        <div className="modal-overlay" onClick={() => setSelectedRecord(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 className="modal-title">Record Information</h2>
              <button className="modal-close" onClick={() => setSelectedRecord(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem', background: 'rgba(3, 169, 244, 0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Patient</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)' }}>{selectedRecord.patient}</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Record ID</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>{selectedRecord.id}</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Document Type</p>
                  <p style={{ fontSize: '1rem', fontWeight: 500 }}>{selectedRecord.type}</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Date Added</p>
                  <p style={{ fontSize: '1rem', fontWeight: 500 }}>{selectedRecord.date}</p>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Attending Doctor</p>
                  <p style={{ fontSize: '1rem', fontWeight: 500 }}>{selectedRecord.doctor}</p>
                </div>
              </div>

              <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '3rem', textAlign: 'center', background: '#f8fafc' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="var(--text-muted)" style={{ opacity: 0.3, marginBottom: '1rem' }}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>Secure Document Preview</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>This document is encrypted. Click download to securely access the file.</p>
              </div>
            </div>
            <div className="modal-footer" style={{ marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => alert('Downloading secure file...')}>Download PDF</button>
              <button className="btn btn-primary" onClick={() => setSelectedRecord(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}