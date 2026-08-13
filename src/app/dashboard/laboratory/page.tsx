"use client";
import { useState } from "react";
import "../dashboard.css";

const initialTests = [
  { id: "LAB-101", patient: "James Smith", test: "Complete Blood Count", date: "2026-08-14", status: "Completed", result: "Normal" },
  { id: "LAB-102", patient: "Linda Garcia", test: "Lipid Panel", date: "2026-08-14", status: "Processing", result: "Pending" },
  { id: "LAB-103", patient: "Robert Johnson", test: "Comprehensive Metabolic Panel", date: "2026-08-13", status: "Completed", result: "Abnormal" },
  { id: "LAB-104", patient: "Patricia Miller", test: "Urinalysis", date: "2026-08-13", status: "Completed", result: "Normal" },
  { id: "LAB-105", patient: "William Wilson", test: "Hemoglobin A1c", date: "2026-08-15", status: "Scheduled", result: "Pending" },
  { id: "LAB-106", patient: "David Anderson", test: "Thyroid Panel", date: "2026-08-15", status: "Completed", result: "Normal" },
  { id: "LAB-107", patient: "Barbara Thomas", test: "Vitamin D", date: "2026-08-15", status: "Completed", result: "Normal" },
  { id: "LAB-108", patient: "Richard Jackson", test: "Liver Function Test", date: "2026-08-16", status: "Processing", result: "Pending" },
  { id: "LAB-109", patient: "Susan White", test: "Coagulation Panel", date: "2026-08-16", status: "Completed", result: "Abnormal" },
  { id: "LAB-110", patient: "Joseph Harris", test: "Urinalysis", date: "2026-08-17", status: "Scheduled", result: "Pending" },
  { id: "LAB-111", patient: "Jessica Martin", test: "Complete Blood Count", date: "2026-08-17", status: "Processing", result: "Pending" },
  { id: "LAB-112", patient: "Thomas Thompson", test: "Lipid Panel", date: "2026-08-18", status: "Completed", result: "Normal" },
  { id: "LAB-113", patient: "Sarah Garcia", test: "Basic Metabolic Panel", date: "2026-08-18", status: "Completed", result: "Abnormal" },
  { id: "LAB-114", patient: "Charles Martinez", test: "COVID-19 PCR", date: "2026-08-18", status: "Processing", result: "Pending" },
  { id: "LAB-115", patient: "Karen Robinson", test: "Hemoglobin A1c", date: "2026-08-19", status: "Scheduled", result: "Pending" },
  { id: "LAB-116", patient: "Christopher Clark", test: "Thyroid Panel", date: "2026-08-19", status: "Processing", result: "Pending" },
  { id: "LAB-117", patient: "Nancy Rodriguez", test: "Vitamin B12", date: "2026-08-19", status: "Completed", result: "Normal" },
  { id: "LAB-118", patient: "Daniel Lewis", test: "Iron Panel", date: "2026-08-20", status: "Scheduled", result: "Pending" },
  { id: "LAB-119", patient: "Lisa Lee", test: "Urinalysis", date: "2026-08-20", status: "Completed", result: "Abnormal" },
  { id: "LAB-120", patient: "Paul Walker", test: "Complete Blood Count", date: "2026-08-20", status: "Scheduled", result: "Pending" },
];

export default function LaboratoryPage() {
  const [labTests, setLabTests] = useState(initialTests);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<any>(null);
  
  const [newTest, setNewTest] = useState({
    patient: "",
    test: "",
    date: new Date().toISOString().split('T')[0],
  });

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTest.patient || !newTest.test) return;
    const newId = `LAB-${100 + labTests.length + 1}`;
    setLabTests([{
      id: newId,
      patient: newTest.patient,
      test: newTest.test,
      date: newTest.date,
      status: "Scheduled",
      result: "Pending"
    }, ...labTests]);
    setIsModalOpen(false);
    setNewTest({ patient: "", test: "", date: new Date().toISOString().split('T')[0] });
  };

  const handleViewResult = (test: any) => {
    setSelectedResult(test);
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Laboratory Results</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>New Test Order</button>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Test ID</th>
              <th>Patient</th>
              <th>Test Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Result</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {labTests.map((test) => (
              <tr key={test.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{test.id}</td>
                <td>{test.patient}</td>
                <td>{test.test}</td>
                <td>{test.date}</td>
                <td>
                  <span className={`badge ${
                    test.status === 'Completed' ? 'badge-success' : 
                    test.status === 'Processing' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {test.status}
                  </span>
                </td>
                <td style={{ color: test.result === 'Abnormal' ? 'red' : 'inherit', fontWeight: test.result === 'Abnormal' ? 600 : 'normal' }}>
                  {test.result}
                </td>
                <td>
                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} 
                    onClick={() => handleViewResult(test)}
                    disabled={test.result === 'Pending'}
                  >
                    View Result
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Test Order Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Create New Lab Order</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handleOrder}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Patient Name</label>
                  <input required type="text" placeholder="e.g. John Doe" value={newTest.patient} onChange={(e) => setNewTest({...newTest, patient: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Test Type</label>
                  <select required value={newTest.test} onChange={(e) => setNewTest({...newTest, test: e.target.value})}>
                    <option value="">Select a Test...</option>
                    <option value="Complete Blood Count">Complete Blood Count</option>
                    <option value="Lipid Panel">Lipid Panel</option>
                    <option value="Comprehensive Metabolic Panel">Comprehensive Metabolic Panel</option>
                    <option value="Urinalysis">Urinalysis</option>
                    <option value="Hemoglobin A1c">Hemoglobin A1c</option>
                    <option value="Thyroid Panel">Thyroid Panel</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Scheduled Date</label>
                  <input required type="date" value={newTest.date} onChange={(e) => setNewTest({...newTest, date: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Place Order</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Result Modal */}
      {selectedResult && (
        <div className="modal-overlay" onClick={() => setSelectedResult(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h2 className="modal-title">Lab Result Details</h2>
              <button className="modal-close" onClick={() => setSelectedResult(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: '1.5rem', background: 'rgba(3, 169, 244, 0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Patient</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', margin: '0.25rem 0 1rem 0' }}>{selectedResult.patient}</p>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Test Performed</p>
                <p style={{ fontSize: '1rem', fontWeight: 500 }}>{selectedResult.test}</p>
              </div>

              <div style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Result Status:</p>
                <h3 style={{ margin: 0, color: selectedResult.result === 'Abnormal' ? '#f44336' : '#4caf50', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {selectedResult.result === 'Abnormal' ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                  )}
                  {selectedResult.result}
                </h3>
                {selectedResult.result === 'Abnormal' && (
                  <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Immediate physician consultation recommended.
                  </p>
                )}
              </div>
            </div>
            <div className="modal-footer" style={{ marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => alert('Downloading PDF...')}>Download PDF</button>
              <button className="btn btn-primary" onClick={() => setSelectedResult(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}