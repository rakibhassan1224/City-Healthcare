"use client";
import { useState } from "react";
import { mockPatients } from "../../../lib/mockData";
import "../dashboard.css";

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredPatients = mockPatients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Patients Management</h1>
        <input 
          type="text" 
          placeholder="Search patients by name or ID..." 
          className="filter-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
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
    </div>
  );
}