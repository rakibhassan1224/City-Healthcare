"use client";
import "../../dashboard/dashboard.css";
import { useState } from "react";

const initialPrescriptions = [
  { id: "PRX-001", patient: "John Doe", medication: "Amoxicillin 500mg", dosage: "1 pill twice daily", status: "Active" },
];

export default function DoctorPrescriptions() {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPrx, setNewPrx] = useState({ patient: "", medication: "", dosage: "" });

  const handlePrescribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrx.patient || !newPrx.medication) return;
    const newId = `PRX-00${prescriptions.length + 2}`;
    setPrescriptions([{
      id: newId,
      ...newPrx,
      status: "Active"
    }, ...prescriptions]);
    setIsModalOpen(false);
    setNewPrx({ patient: "", medication: "", dosage: "" });
  };

  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Prescriptions</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Write Prescription</button>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Medication</th>
              <th>Dosage</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((prx) => (
              <tr key={prx.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{prx.id}</td>
                <td style={{ fontWeight: 500 }}>{prx.patient}</td>
                <td>{prx.medication}</td>
                <td>{prx.dosage}</td>
                <td>
                  <span className={`badge ${
                    prx.status === 'Active' ? 'badge-success' : 'badge-warning'
                  }`}>
                    {prx.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} disabled={prx.status === 'Revoked'} onClick={() => {
                    setPrescriptions(prescriptions.map(p => p.id === prx.id ? { ...p, status: "Revoked" } : p));
                  }}>
                    Revoke
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Write Prescription</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handlePrescribe}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Patient Name</label>
                  <input required type="text" placeholder="e.g. John Doe" value={newPrx.patient} onChange={(e) => setNewPrx({...newPrx, patient: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Medication (Links to Pharmacy Stock)</label>
                  <select required value={newPrx.medication} onChange={(e) => setNewPrx({...newPrx, medication: e.target.value})}>
                    <option value="">Select Medication...</option>
                    <option value="Amoxicillin 500mg">Amoxicillin 500mg</option>
                    <option value="Lisinopril 10mg">Lisinopril 10mg</option>
                    <option value="Metformin 1000mg">Metformin 1000mg</option>
                    <option value="Omeprazole 20mg">Omeprazole 20mg</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Dosage & Instructions</label>
                  <input required type="text" placeholder="e.g. 1 pill twice daily after meals" value={newPrx.dosage} onChange={(e) => setNewPrx({...newPrx, dosage: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Prescribe</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
