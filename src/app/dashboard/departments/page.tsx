"use client";
import { useState } from "react";
import "../dashboard.css";
import { mockDoctors } from "../../../lib/mockData";

const initialDepartments = [
  { id: "DEP-01", name: "Cardiology", head: "Dr. James Smith", staffCount: 12, beds: 45, status: "Active" },
  { id: "DEP-02", name: "Neurology", head: "Dr. Sarah Taylor", staffCount: 8, beds: 30, status: "Active" },
  { id: "DEP-03", name: "Pediatrics", head: "Dr. Michael Brown", staffCount: 15, beds: 50, status: "Active" },
  { id: "DEP-04", name: "Orthopedics", head: "Dr. Karen Moore", staffCount: 10, beds: 35, status: "Active" },
  { id: "DEP-05", name: "Dermatology", head: "Dr. David Davis", staffCount: 5, beds: 10, status: "Active" },
  { id: "DEP-06", name: "Oncology", head: "Dr. Elizabeth Garcia", staffCount: 14, beds: 40, status: "Active" },
];

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<any>(null);

  const [newDept, setNewDept] = useState({
    name: "",
    head: "",
    staffCount: "",
    beds: "",
    status: "Active"
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDept.name || !newDept.head) return;
    
    const newId = `DEP-0${departments.length + 1}`;
    setDepartments([...departments, {
      id: newId,
      name: newDept.name,
      head: newDept.head,
      staffCount: parseInt(newDept.staffCount) || 0,
      beds: parseInt(newDept.beds) || 0,
      status: newDept.status
    }]);
    setIsAddModalOpen(false);
    setNewDept({ name: "", head: "", staffCount: "", beds: "", status: "Active" });
  };

  // Get doctors belonging to the selected department
  const getDoctorsForDept = (deptName: string) => {
    return mockDoctors.filter(doc => doc.specialty === deptName);
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Hospital Departments</h1>
        <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>Add Department</button>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Dept ID</th>
              <th>Department Name</th>
              <th>Head of Department</th>
              <th>Staff Count</th>
              <th>Available Beds</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dep) => (
              <tr key={dep.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{dep.id}</td>
                <td style={{ fontWeight: 600 }}>{dep.name}</td>
                <td>{dep.head}</td>
                <td>{dep.staffCount}</td>
                <td>{dep.beds}</td>
                <td>
                  <span className={`badge ${dep.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                    {dep.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setSelectedDept(dep)}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Department Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add New Department</h2>
              <button className="modal-close" onClick={() => setIsAddModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            
            <form onSubmit={handleAdd}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Department Name</label>
                  <input required type="text" placeholder="e.g. Neurology" value={newDept.name} onChange={(e) => setNewDept({...newDept, name: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Head of Department</label>
                  <input required type="text" placeholder="e.g. Dr. John Doe" value={newDept.head} onChange={(e) => setNewDept({...newDept, head: e.target.value})} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Staff Count</label>
                    <input required type="number" min="0" value={newDept.staffCount} onChange={(e) => setNewDept({...newDept, staffCount: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Available Beds</label>
                    <input required type="number" min="0" value={newDept.beds} onChange={(e) => setNewDept({...newDept, beds: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select required value={newDept.status} onChange={(e) => setNewDept({...newDept, status: e.target.value})}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Department</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {selectedDept && (
        <div className="modal-overlay" onClick={() => setSelectedDept(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedDept.name} Department Details</h2>
              <button className="modal-close" onClick={() => setSelectedDept(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(3, 169, 244, 0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Head of Department</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)' }}>{selectedDept.head}</p>
                </div>
                <div style={{ background: 'rgba(3, 169, 244, 0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Capacity</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {selectedDept.beds} Beds &bull; {selectedDept.staffCount} Staff
                  </p>
                </div>
              </div>

              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Doctors in {selectedDept.name}
              </h3>
              
              <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {getDoctorsForDept(selectedDept.name).length > 0 ? (
                  getDoctorsForDept(selectedDept.name).map(doc => (
                    <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <div>
                        <p style={{ fontWeight: 600 }}>{doc.name}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Lic: {doc.licenseNumber}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.85rem' }}>{doc.experience}</p>
                        <span className={`badge ${doc.status === 'Available' ? 'badge-success' : 'badge-warning'}`} style={{ marginTop: '0.25rem', display: 'inline-block' }}>
                          {doc.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No doctors currently assigned to this department.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}