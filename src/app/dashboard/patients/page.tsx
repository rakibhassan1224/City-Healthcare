"use client";
import { useState } from "react";
import { mockPatients } from "../../../lib/mockData";
import "../dashboard.css";

export default function PatientsPage() {
  const [patients, setPatients] = useState(mockPatients);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New patient state
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    bloodType: "",
    contact: "",
    status: "Outpatient"
  });
  
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name) return;
    
    // Generate simple ID based on length
    const newId = `P-${1000 + patients.length + 1}`;
    
    setPatients([
      {
        id: newId,
        name: newPatient.name,
        age: parseInt(newPatient.age) || 0,
        gender: newPatient.gender,
        bloodType: newPatient.bloodType,
        contact: newPatient.contact,
        status: newPatient.status,
        admissionDate: new Date().toISOString()
      },
      ...patients
    ]);
    
    setIsModalOpen(false);
    setNewPatient({
      name: "",
      age: "",
      gender: "",
      bloodType: "",
      contact: "",
      status: "Outpatient"
    });
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Patients Management</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Search patients by name or ID..." 
            className="filter-input"
            style={{ width: '250px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            Add Patient
          </button>
        </div>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Blood Type</th>
              <th>Contact</th>
              <th>Admission Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.bloodType}</td>
                <td>{patient.contact}</td>
                <td>{new Date(patient.admissionDate).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${
                    patient.status === 'Admitted' ? 'badge-danger' : 
                    patient.status === 'Discharged' ? 'badge-success' : 'badge-info'
                  }`}>
                    {patient.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredPatients.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '2rem' }}>No patients found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Patient Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add New Patient</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handleAddPatient}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Name</label>
                  <input required type="text" placeholder="e.g. Michael Scott" value={newPatient.name} onChange={(e) => setNewPatient({...newPatient, name: e.target.value})} />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Age</label>
                    <input required type="number" min="0" value={newPatient.age} onChange={(e) => setNewPatient({...newPatient, age: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Gender</label>
                    <select required value={newPatient.gender} onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Blood Type</label>
                    <select required value={newPatient.bloodType} onChange={(e) => setNewPatient({...newPatient, bloodType: e.target.value})}>
                      <option value="">Select Type</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Contact Number</label>
                    <input required type="text" placeholder="e.g. 555-0123" value={newPatient.contact} onChange={(e) => setNewPatient({...newPatient, contact: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Initial Status</label>
                  <select required value={newPatient.status} onChange={(e) => setNewPatient({...newPatient, status: e.target.value})}>
                    <option value="Outpatient">Outpatient</option>
                    <option value="Admitted">Admitted</option>
                    <option value="Discharged">Discharged</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Register Patient</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}