"use client";
import { useState } from "react";
import { mockDoctors } from "../../../lib/mockData";
import "../dashboard.css";

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredDoctors = mockDoctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Doctors Directory</h1>
        <input 
          type="text" 
          placeholder="Search doctors by name or specialty..." 
          className="filter-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Doctor ID</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>License No.</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Experience</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredDoctors.map((doctor) => (
              <tr key={doctor.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{doctor.id}</td>
                <td style={{ fontWeight: 600 }}>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td style={{ fontFamily: 'monospace' }}>{doctor.licenseNumber}</td>
                <td>{doctor.phone}</td>
                <td>{doctor.email}</td>
                <td>{doctor.experience}</td>
                <td>
                  <span className={`badge ${
                    doctor.status === 'Available' ? 'badge-success' : 'badge-warning'
                  }`}>
                    {doctor.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredDoctors.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '2rem' }}>No doctors found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}