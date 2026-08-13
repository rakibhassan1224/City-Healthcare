"use client";
import { useState, useEffect } from "react";
import "../dashboard.css";

const initialInvoices = [
  { id: "INV-00921", patient: "James Smith", amount: "RM 450.00", date: "2026-08-12", dueDate: "2026-08-26", status: "Paid" },
  { id: "INV-00922", patient: "Linda Garcia", amount: "RM 1,200.00", date: "2026-08-13", dueDate: "2026-08-27", status: "Pending" },
  { id: "INV-00923", patient: "Robert Johnson", amount: "RM 150.00", date: "2026-08-13", dueDate: "2026-08-27", status: "Paid" },
  { id: "INV-00924", patient: "Patricia Miller", amount: "RM 3,450.00", date: "2026-08-14", dueDate: "2026-08-28", status: "Overdue" },
  { id: "INV-00925", patient: "William Wilson", amount: "RM 85.00", date: "2026-08-14", dueDate: "2026-08-28", status: "Pending" },
  { id: "INV-00926", patient: "David Anderson", amount: "RM 540.00", date: "2026-08-15", dueDate: "2026-08-29", status: "Paid" },
  { id: "INV-00927", patient: "Barbara Thomas", amount: "RM 2,100.00", date: "2026-08-15", dueDate: "2026-08-29", status: "Pending" },
  { id: "INV-00928", patient: "Richard Jackson", amount: "RM 350.00", date: "2026-08-16", dueDate: "2026-08-30", status: "Paid" },
  { id: "INV-00929", patient: "Susan White", amount: "RM 8,900.00", date: "2026-08-16", dueDate: "2026-08-30", status: "Overdue" },
  { id: "INV-00930", patient: "Joseph Harris", amount: "RM 120.00", date: "2026-08-17", dueDate: "2026-08-31", status: "Pending" },
  { id: "INV-00931", patient: "Jessica Martin", amount: "RM 675.00", date: "2026-08-17", dueDate: "2026-08-31", status: "Paid" },
  { id: "INV-00932", patient: "Thomas Thompson", amount: "RM 4,200.00", date: "2026-08-18", dueDate: "2026-09-01", status: "Pending" },
  { id: "INV-00933", patient: "Sarah Garcia", amount: "RM 250.00", date: "2026-08-18", dueDate: "2026-09-01", status: "Paid" },
  { id: "INV-00934", patient: "Charles Martinez", amount: "RM 1,850.00", date: "2026-08-19", dueDate: "2026-09-02", status: "Pending" },
  { id: "INV-00935", patient: "Karen Robinson", amount: "RM 90.00", date: "2026-08-19", dueDate: "2026-09-02", status: "Paid" },
  { id: "INV-00936", patient: "Christopher Clark", amount: "RM 5,600.00", date: "2026-08-20", dueDate: "2026-09-03", status: "Overdue" },
  { id: "INV-00937", patient: "Nancy Rodriguez", amount: "RM 320.00", date: "2026-08-20", dueDate: "2026-09-03", status: "Pending" },
  { id: "INV-00938", patient: "Daniel Lewis", amount: "RM 1,450.00", date: "2026-08-21", dueDate: "2026-09-04", status: "Paid" },
  { id: "INV-00939", patient: "Lisa Lee", amount: "RM 75.00", date: "2026-08-21", dueDate: "2026-09-04", status: "Pending" },
  { id: "INV-00940", patient: "Paul Walker", amount: "RM 890.00", date: "2026-08-22", dueDate: "2026-09-05", status: "Paid" },
];

export default function BillingPage() {
  const [invoices, setInvoices] = useState<any[]>(initialInvoices);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newInv, setNewInv] = useState({
    patient: "",
    amount: "",
    date: "",
    dueDate: "",
    status: "Pending"
  });

  useEffect(() => {
    const saved = localStorage.getItem('newBills');
    if (saved) {
      const newBills = JSON.parse(saved).map((b: any) => ({
        id: b.invoiceId,
        patient: b.patient,
        amount: b.amount,
        date: b.date,
        dueDate: "-", // paid immediately
        status: b.status
      }));
      setInvoices([...initialInvoices, ...newBills]);
    }
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInv.patient || !newInv.amount || !newInv.date || !newInv.dueDate) return;

    const newEntry = {
      id: `INV-00${Math.floor(1000 + Math.random() * 9000)}`,
      ...newInv,
      amount: `RM ${newInv.amount}`
    };

    setInvoices([...invoices, newEntry]);
    setIsModalOpen(false);
    setNewInv({ patient: "", amount: "", date: "", dueDate: "", status: "Pending" });
  };

  const handleViewPdf = (inv: any) => {
    // Store invoice data temporarily for the print page
    localStorage.setItem('printInvoice', JSON.stringify(inv));
    
    // Open print page in new tab
    window.open('/dashboard/billing/invoice', '_blank');
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Billing & Invoices</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Generate Invoice</button>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Patient</th>
              <th>Amount</th>
              <th>Invoice Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{inv.id}</td>
                <td>{inv.patient}</td>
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
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => handleViewPdf(inv)}>View PDF</button>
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
              <h2 className="modal-title">Generate New Invoice</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            
            <form onSubmit={handleGenerate}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Patient Name</label>
                  <input required type="text" placeholder="e.g. John Doe" value={newInv.patient} onChange={(e) => setNewInv({...newInv, patient: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Amount (RM)</label>
                  <input required type="number" step="0.01" placeholder="e.g. 150.00" value={newInv.amount} onChange={(e) => setNewInv({...newInv, amount: e.target.value})} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Invoice Date</label>
                    <input required type="date" value={newInv.date} onChange={(e) => setNewInv({...newInv, date: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Due Date</label>
                    <input required type="date" value={newInv.dueDate} onChange={(e) => setNewInv({...newInv, dueDate: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select required value={newInv.status} onChange={(e) => setNewInv({...newInv, status: e.target.value})}>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Generate Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}