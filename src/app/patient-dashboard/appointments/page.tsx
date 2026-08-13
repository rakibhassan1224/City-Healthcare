"use client";
import { useState } from "react";
import "../../dashboard/dashboard.css";

const initialAppointments = [
  { id: "APT-2023", doctor: "Dr. Sarah Taylor", department: "Neurology", date: "2026-08-20", time: "10:30 AM", type: "Follow-up", status: "Upcoming" },
  { id: "APT-1940", doctor: "Dr. James Smith", department: "Cardiology", date: "2026-07-15", time: "09:00 AM", type: "General Checkup", status: "Completed" },
];

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newApt, setNewApt] = useState({ doctor: "", department: "", date: "", time: "", type: "General Checkup" });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApt.doctor || !newApt.date) return;
    const newId = `APT-${Math.floor(2000 + Math.random() * 1000)}`;
    setAppointments([{
      id: newId,
      ...newApt,
      status: "Upcoming"
    }, ...appointments]);
    setIsModalOpen(false);
    setNewApt({ doctor: "", department: "", date: "", time: "", type: "General Checkup" });
  };

  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Appointments</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Book Appointment</button>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{apt.id}</td>
                <td style={{ fontWeight: 500 }}>{apt.doctor}</td>
                <td>{apt.department}</td>
                <td>{apt.date}</td>
                <td>{apt.time}</td>
                <td>{apt.type}</td>
                <td>
                  <span className={`badge ${
                    apt.status === 'Completed' ? 'badge-success' : 'badge-info'
                  }`}>
                    {apt.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} disabled={apt.status === 'Completed'}>
                    Reschedule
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
              <h2 className="modal-title">Book New Appointment</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handleBook}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Department</label>
                  <select required value={newApt.department} onChange={(e) => setNewApt({...newApt, department: e.target.value})}>
                    <option value="">Select Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Doctor</label>
                  <select required value={newApt.doctor} onChange={(e) => setNewApt({...newApt, doctor: e.target.value})}>
                    <option value="">Select Doctor</option>
                    <option value="Dr. Sarah Taylor">Dr. Sarah Taylor</option>
                    <option value="Dr. James Smith">Dr. James Smith</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Date</label>
                    <input required type="date" value={newApt.date} onChange={(e) => setNewApt({...newApt, date: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Time</label>
                    <input required type="time" value={newApt.time} onChange={(e) => setNewApt({...newApt, time: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Appointment Type</label>
                  <select required value={newApt.type} onChange={(e) => setNewApt({...newApt, type: e.target.value})}>
                    <option value="General Checkup">General Checkup</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Consultation">Consultation</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Book Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
