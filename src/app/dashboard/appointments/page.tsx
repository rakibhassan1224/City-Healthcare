"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockPatients, mockDoctors } from "../../../lib/mockData";
import "../dashboard.css";

const initialAppointments = [
  { id: "APT-001", patient: "James Smith", doctor: "Dr. Sarah Taylor", department: "Cardiology", date: "2026-08-15", time: "09:00 AM", status: "Scheduled" },
  { id: "APT-002", patient: "Linda Garcia", doctor: "Dr. Michael Brown", department: "Neurology", date: "2026-08-15", time: "10:30 AM", status: "Scheduled" },
  { id: "APT-003", patient: "Robert Johnson", doctor: "Dr. Karen Moore", department: "Pediatrics", date: "2026-08-15", time: "11:15 AM", status: "Cancelled" },
  { id: "APT-004", patient: "Patricia Miller", doctor: "Dr. David Davis", department: "Orthopedics", date: "2026-08-15", time: "02:00 PM", status: "Completed" },
  { id: "APT-005", patient: "William Wilson", doctor: "Dr. Elizabeth Garcia", department: "Dermatology", date: "2026-08-16", time: "09:30 AM", status: "Scheduled" },
  { id: "APT-006", patient: "David Anderson", doctor: "Dr. James Smith", department: "Cardiology", date: "2026-08-16", time: "10:00 AM", status: "Scheduled" },
  { id: "APT-007", patient: "Barbara Thomas", doctor: "Dr. Sarah Taylor", department: "Neurology", date: "2026-08-16", time: "11:30 AM", status: "Scheduled" },
  { id: "APT-008", patient: "Richard Jackson", doctor: "Dr. Michael Brown", department: "Pediatrics", date: "2026-08-16", time: "01:15 PM", status: "Completed" },
  { id: "APT-009", patient: "Susan White", doctor: "Dr. Karen Moore", department: "Orthopedics", date: "2026-08-17", time: "09:00 AM", status: "Scheduled" },
  { id: "APT-010", patient: "Joseph Harris", doctor: "Dr. David Davis", department: "Dermatology", date: "2026-08-17", time: "10:45 AM", status: "Cancelled" },
  { id: "APT-011", patient: "Jessica Martin", doctor: "Dr. Elizabeth Garcia", department: "Cardiology", date: "2026-08-17", time: "02:30 PM", status: "Scheduled" },
  { id: "APT-012", patient: "Thomas Thompson", doctor: "Dr. James Smith", department: "Neurology", date: "2026-08-18", time: "08:30 AM", status: "Scheduled" },
  { id: "APT-013", patient: "Sarah Garcia", doctor: "Dr. Sarah Taylor", department: "Pediatrics", date: "2026-08-18", time: "11:00 AM", status: "Completed" },
  { id: "APT-014", patient: "Charles Martinez", doctor: "Dr. Michael Brown", department: "Orthopedics", date: "2026-08-18", time: "01:00 PM", status: "Scheduled" },
  { id: "APT-015", patient: "Karen Robinson", doctor: "Dr. Karen Moore", department: "Dermatology", date: "2026-08-19", time: "09:15 AM", status: "Scheduled" },
  { id: "APT-016", patient: "Christopher Clark", doctor: "Dr. David Davis", department: "Cardiology", date: "2026-08-19", time: "10:30 AM", status: "Cancelled" },
  { id: "APT-017", patient: "Nancy Rodriguez", doctor: "Dr. Elizabeth Garcia", department: "Neurology", date: "2026-08-19", time: "02:45 PM", status: "Scheduled" },
  { id: "APT-018", patient: "Daniel Lewis", doctor: "Dr. James Smith", department: "Pediatrics", date: "2026-08-20", time: "09:00 AM", status: "Scheduled" },
  { id: "APT-019", patient: "Lisa Lee", doctor: "Dr. Sarah Taylor", department: "Orthopedics", date: "2026-08-20", time: "11:30 AM", status: "Completed" },
  { id: "APT-020", patient: "Paul Walker", doctor: "Dr. Michael Brown", department: "Dermatology", date: "2026-08-20", time: "03:00 PM", status: "Scheduled" }
];

export default function AppointmentsPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState(initialAppointments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newApt, setNewApt] = useState({
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
  });

  const availableDoctors = mockDoctors.filter(d => d.status === 'Available');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApt.patient || !newApt.doctor || !newApt.date || !newApt.time) return;

    const newId = `APT-00${appointments.length + 1}`;
    
    // Instead of just adding it, we save it locally and redirect to payment
    const appointmentData = {
      id: newId,
      ...newApt,
      fee: "150.00"
    };
    
    // Store in localStorage to retrieve on the payment page
    localStorage.setItem('pendingAppointment', JSON.stringify(appointmentData));
    
    router.push('/dashboard/appointments/payment');
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Appointments</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Book New Appointment</button>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{apt.id}</td>
                <td>{apt.patient}</td>
                <td>{apt.doctor}</td>
                <td>{apt.department}</td>
                <td>{apt.date}</td>
                <td>{apt.time}</td>
                <td>
                  <span className={`badge ${
                    apt.status === 'Completed' ? 'badge-success' : 
                    apt.status === 'Cancelled' ? 'badge-danger' : 'badge-info'
                  }`}>
                    {apt.status}
                  </span>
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
                  <label>Patient Name</label>
                  <input required type="text" placeholder="e.g. John Doe" value={newApt.patient} onChange={(e) => setNewApt({...newApt, patient: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Doctor</label>
                  <select required value={newApt.doctor} onChange={(e) => setNewApt({...newApt, doctor: e.target.value})}>
                    <option value="" disabled>Select an available doctor</option>
                    {availableDoctors.map(d => (
                      <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <select required value={newApt.department} onChange={(e) => setNewApt({...newApt, department: e.target.value})}>
                    <option value="" disabled>Select Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Dermatology">Dermatology</option>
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
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}