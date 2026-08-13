"use client";
import "../../dashboard/dashboard.css";

const patientBills = [
  { id: "INV-00923", amount: "RM 150.00", date: "2026-08-13", dueDate: "2026-08-27", status: "Paid" },
];

export default function PatientBilling() {
  return (
    <div className="dashboard-content animate-fade-up">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Billing & Invoices</h1>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Amount</th>
              <th>Invoice Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patientBills.map((inv) => (
              <tr key={inv.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{inv.id}</td>
                <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                <td>{inv.date}</td>
                <td>{inv.dueDate}</td>
                <td>
                  <span className={`badge ${
                    inv.status === 'Paid' ? 'badge-success' : 
                    inv.status === 'Overdue' ? 'badge-danger' : 'badge-warning'
                  }`}>
                    {inv.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} disabled={inv.status === 'Paid'}>
                    Pay Now
                  </button>
                </td>
              </tr>
            ))}
            {patientBills.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No bills found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
