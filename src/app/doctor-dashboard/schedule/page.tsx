"use client";
import "../../dashboard/dashboard.css";
import { useState } from "react";

const initialSchedule = [
  { id: "APT-2023", patient: "John Doe", time: "10:30 AM", type: "Follow-up", status: "Upcoming" },
  { id: "APT-2024", patient: "Jane Smith", time: "11:00 AM", type: "Consultation", status: "Upcoming" },
  { id: "APT-1940", patient: "Alan Walker", time: "09:00 AM", type: "General Checkup", status: "Completed" },
];

export default function DoctorSchedule() {
  const [schedule, setSchedule] = useState(initialSchedule);

  const completeAppointment = (id: string) => {
    setSchedule(schedule.map(apt => apt.id === id ? { ...apt, status: "Completed" } : apt));
  };

  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Schedule (Today)</h1>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((apt) => (
              <tr key={apt.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{apt.id}</td>
                <td style={{ fontWeight: 500 }}>{apt.patient}</td>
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
                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} 
                    disabled={apt.status === 'Completed'}
                    onClick={() => completeAppointment(apt.id)}
                  >
                    Mark Completed
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
