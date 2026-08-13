"use client";
import { useState } from "react";
import "../dashboard.css";

const initialInventory = [
  { id: "MED-001", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 1250, price: "RM 12.00", status: "In Stock" },
  { id: "MED-002", name: "Lisinopril 10mg", category: "Blood Pressure", stock: 85, price: "RM 25.50", status: "Low Stock" },
  { id: "MED-003", name: "Metformin 1000mg", category: "Diabetes", stock: 3200, price: "RM 15.00", status: "In Stock" },
  { id: "MED-004", name: "Atorvastatin 20mg", category: "Cholesterol", stock: 0, price: "RM 30.00", status: "Out of Stock" },
  { id: "MED-005", name: "Omeprazole 20mg", category: "Antacid", stock: 450, price: "RM 18.25", status: "In Stock" },
  { id: "MED-006", name: "Azithromycin 250mg", category: "Antibiotic", stock: 800, price: "RM 22.00", status: "In Stock" },
  { id: "MED-007", name: "Amlodipine 5mg", category: "Blood Pressure", stock: 15, price: "RM 14.50", status: "Low Stock" },
  { id: "MED-008", name: "Losartan 50mg", category: "Blood Pressure", stock: 2100, price: "RM 19.00", status: "In Stock" },
  { id: "MED-009", name: "Levothyroxine 50mcg", category: "Thyroid", stock: 0, price: "RM 10.50", status: "Out of Stock" },
  { id: "MED-010", name: "Albuterol Inhaler", category: "Asthma", stock: 65, price: "RM 45.00", status: "Low Stock" },
  { id: "MED-011", name: "Gabapentin 300mg", category: "Nerve Pain", stock: 950, price: "RM 28.00", status: "In Stock" },
  { id: "MED-012", name: "Sertraline 50mg", category: "Antidepressant", stock: 1400, price: "RM 20.00", status: "In Stock" },
  { id: "MED-013", name: "Hydrochlorothiazide 25mg", category: "Diuretic", stock: 30, price: "RM 8.00", status: "Low Stock" },
  { id: "MED-014", name: "Pantoprazole 40mg", category: "Antacid", stock: 300, price: "RM 24.00", status: "In Stock" },
  { id: "MED-015", name: "Montelukast 10mg", category: "Allergy", stock: 550, price: "RM 35.00", status: "In Stock" },
  { id: "MED-016", name: "Escitalopram 10mg", category: "Antidepressant", stock: 0, price: "RM 26.50", status: "Out of Stock" },
  { id: "MED-017", name: "Rosuvastatin 10mg", category: "Cholesterol", stock: 80, price: "RM 32.00", status: "Low Stock" },
  { id: "MED-018", name: "Clopidogrel 75mg", category: "Blood Thinner", stock: 1100, price: "RM 40.00", status: "In Stock" },
  { id: "MED-019", name: "Tamsulosin 0.4mg", category: "Prostate", stock: 650, price: "RM 16.50", status: "In Stock" },
  { id: "MED-020", name: "Meloxicam 15mg", category: "Anti-inflammatory", stock: 45, price: "RM 11.00", status: "Low Stock" },
];

export default function PharmacyPage() {
  const [inventory, setInventory] = useState(initialInventory);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "", stock: "", price: "", status: "In Stock" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.category) return;
    const newId = `MED-0${inventory.length + 1}`;
    setInventory([...inventory, {
      id: newId,
      name: newItem.name,
      category: newItem.category,
      stock: parseInt(newItem.stock) || 0,
      price: `RM ${parseFloat(newItem.price || "0").toFixed(2)}`,
      status: newItem.status
    }]);
    setIsModalOpen(false);
    setNewItem({ name: "", category: "", stock: "", price: "", status: "In Stock" });
  };

  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <div className="page-header-actions">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Pharmacy Inventory</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Add Medication</button>
      </div>
      
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Item ID</th>
              <th>Medication Name</th>
              <th>Category</th>
              <th>Stock Level</th>
              <th>Unit Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.id}>
                <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.id}</td>
                <td style={{ fontWeight: 600 }}>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock} units</td>
                <td>{item.price}</td>
                <td>
                  <span className={`badge ${
                    item.status === 'In Stock' ? 'badge-success' : 
                    item.status === 'Low Stock' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => alert('Editing medication details is disabled in this demo.')}>
                    Edit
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
              <h2 className="modal-title">Add New Medication</h2>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
              </button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Medication Name</label>
                  <input required type="text" placeholder="e.g. Paracetamol 500mg" value={newItem.name} onChange={(e) => setNewItem({...newItem, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input required type="text" placeholder="e.g. Painkiller" value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Stock Quantity</label>
                    <input required type="number" min="0" value={newItem.stock} onChange={(e) => setNewItem({...newItem, stock: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Unit Price (RM)</label>
                    <input required type="number" step="0.01" min="0" value={newItem.price} onChange={(e) => setNewItem({...newItem, price: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={newItem.status} onChange={(e) => setNewItem({...newItem, status: e.target.value})}>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Medication</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}