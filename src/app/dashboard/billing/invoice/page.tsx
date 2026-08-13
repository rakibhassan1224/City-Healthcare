"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function InvoicePrintPage() {
  const router = useRouter();
  const [invoice, setInvoice] = useState<any>(null);

  useEffect(() => {
    // Retrieve invoice data from localStorage
    const saved = localStorage.getItem('printInvoice');
    if (saved) {
      setInvoice(JSON.parse(saved));
      
      // Give a tiny delay for React to render the DOM, then pop the print dialog
      setTimeout(() => {
        window.print();
      }, 500);
    } else {
      // If someone manually navigates here without data, send them back
      router.push('/dashboard/billing');
    }
  }, [router]);

  if (!invoice) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Invoice Data...</div>;

  return (
    <div className="invoice-container">
      <div className="invoice-paper">
        {/* Invoice Header */}
        <div className="invoice-header">
          <div className="invoice-brand">
            <Image src="/city-healthcare-logo.jpg" alt="City Healthcare Logo" width={64} height={64} style={{ borderRadius: '12px' }} />
            <div>
              <h1 className="brand-name">City Healthcare</h1>
              <p className="brand-address">123 Health Avenue, Medical District</p>
              <p className="brand-contact">Tel: +60 3-1234 5678 | Email: billing@citycare.com</p>
            </div>
          </div>
          <div className="invoice-title-area">
            <h1 className="invoice-title">TAX INVOICE</h1>
            <p className="invoice-id">#{invoice.id}</p>
          </div>
        </div>

        <div className="invoice-divider"></div>

        {/* Invoice Meta */}
        <div className="invoice-meta">
          <div className="meta-box">
            <h3 className="meta-label">Billed To:</h3>
            <p className="meta-value">{invoice.patient}</p>
            <p className="meta-sub">Patient ID: PT-{Math.floor(1000 + Math.random() * 9000)}</p>
          </div>
          <div className="meta-box align-right">
            <h3 className="meta-label">Invoice Date:</h3>
            <p className="meta-value">{invoice.date}</p>
            <div style={{ marginTop: '0.75rem' }}>
              <h3 className="meta-label">Due Date:</h3>
              <p className="meta-value">{invoice.dueDate}</p>
            </div>
          </div>
        </div>

        {/* Invoice Items Table */}
        <table className="invoice-table">
          <thead>
            <tr>
              <th>Description</th>
              <th style={{ width: '150px', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div style={{ fontWeight: 600 }}>Medical Consultation & Services</div>
                <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.25rem' }}>General assessment, vital checks, and specialized care.</div>
              </td>
              <td style={{ textAlign: 'right', fontWeight: 500 }}>{invoice.amount}</td>
            </tr>
          </tbody>
        </table>

        {/* Invoice Totals */}
        <div className="invoice-totals">
          <div className="totals-row">
            <span>Subtotal</span>
            <span>{invoice.amount}</span>
          </div>
          <div className="totals-row">
            <span>Tax (0%)</span>
            <span>RM 0.00</span>
          </div>
          <div className="invoice-divider" style={{ margin: '0.5rem 0' }}></div>
          <div className="totals-row grand-total">
            <span>Total Due</span>
            <span>{invoice.amount}</span>
          </div>
          
          <div className="status-badge" data-status={invoice.status}>
            {invoice.status.toUpperCase()}
          </div>
        </div>

        {/* Footer */}
        <div className="invoice-footer">
          <p>Thank you for choosing City Healthcare.</p>
          <p>If you have any questions regarding this invoice, please contact our billing department.</p>
          <div className="signature-area">
            <div className="signature-line">Authorized Signature</div>
          </div>
        </div>
      </div>
      
      {/* Hide these controls when printing */}
      <div className="print-controls">
        <button onClick={() => window.print()} className="btn btn-primary">Print / Save as PDF</button>
        <button onClick={() => router.push('/dashboard/billing')} className="btn btn-outline" style={{ background: 'white' }}>Return to Billing</button>
      </div>

      {/* Embedded Styles specifically for the invoice */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --inv-primary: #03a9f4;
          --inv-text: #333;
          --inv-muted: #666;
          --inv-border: #eee;
        }
        
        body {
          background: #f0f2f5;
          margin: 0;
          padding: 2rem;
          font-family: 'Inter', -apple-system, sans-serif;
          color: var(--inv-text);
        }

        .invoice-container {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .invoice-paper {
          background: white;
          padding: 3rem;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          position: relative;
          overflow: hidden;
        }
        
        .invoice-paper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(90deg, #03a9f4, #4caf50);
        }

        .invoice-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
        }

        .invoice-brand {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .brand-name {
          margin: 0 0 0.25rem 0;
          font-size: 1.5rem;
          color: var(--inv-primary);
        }

        .brand-address, .brand-contact {
          margin: 0;
          font-size: 0.85rem;
          color: var(--inv-muted);
        }

        .invoice-title-area {
          text-align: right;
        }

        .invoice-title {
          margin: 0 0 0.25rem 0;
          font-size: 2rem;
          letter-spacing: 2px;
          color: #222;
        }

        .invoice-id {
          margin: 0;
          font-size: 1rem;
          color: var(--inv-muted);
          font-weight: 500;
        }

        .invoice-divider {
          height: 1px;
          background: var(--inv-border);
          margin: 2rem 0;
        }

        .invoice-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 3rem;
        }

        .meta-box {
          display: flex;
          flex-direction: column;
        }

        .meta-box.align-right {
          text-align: right;
        }

        .meta-label {
          margin: 0 0 0.5rem 0;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--inv-muted);
        }

        .meta-value {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--inv-text);
        }

        .meta-sub {
          margin: 0.25rem 0 0 0;
          font-size: 0.85rem;
          color: var(--inv-muted);
        }

        .invoice-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 3rem;
        }

        .invoice-table th {
          text-align: left;
          padding: 1rem;
          background: #f8fafc;
          border-bottom: 2px solid var(--inv-primary);
          color: var(--inv-text);
          font-weight: 600;
        }

        .invoice-table td {
          padding: 1.5rem 1rem;
          border-bottom: 1px solid var(--inv-border);
        }

        .invoice-totals {
          width: 300px;
          margin-left: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          position: relative;
        }

        .totals-row {
          display: flex;
          justify-content: space-between;
          font-size: 1rem;
        }

        .grand-total {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--inv-primary);
        }

        .status-badge {
          position: absolute;
          top: -20px;
          right: 320px;
          padding: 0.5rem 2rem;
          border-radius: 4px;
          font-weight: 700;
          font-size: 1.5rem;
          letter-spacing: 4px;
          transform: rotate(-15deg);
          opacity: 0.7;
          border: 4px solid;
        }

        .status-badge[data-status="Paid"] {
          color: #4caf50;
          border-color: #4caf50;
        }

        .status-badge[data-status="Pending"] {
          color: #ff9800;
          border-color: #ff9800;
        }

        .status-badge[data-status="Overdue"] {
          color: #f44336;
          border-color: #f44336;
        }

        .invoice-footer {
          margin-top: 4rem;
          text-align: center;
          color: var(--inv-muted);
          font-size: 0.85rem;
        }

        .signature-area {
          margin-top: 3rem;
          display: flex;
          justify-content: flex-end;
        }

        .signature-line {
          width: 200px;
          border-top: 1px solid var(--inv-text);
          text-align: center;
          padding-top: 0.5rem;
          color: var(--inv-text);
          font-weight: 500;
        }

        .print-controls {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        .btn {
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          font-family: inherit;
          font-size: 1rem;
          transition: all 0.2s;
        }

        .btn-primary {
          background: var(--inv-primary);
          color: white;
          box-shadow: 0 4px 12px rgba(3, 169, 244, 0.3);
        }
        
        .btn-primary:hover {
          background: #0288d1;
        }

        .btn-outline {
          border: 2px solid var(--inv-border);
          color: var(--inv-text);
        }

        /* Print Media Query */
        @media print {
          body {
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          
          .invoice-container {
            max-width: 100% !important;
            width: 100% !important;
            margin: 0 !important;
          }

          .invoice-paper {
            box-shadow: none !important;
            padding: 0 !important;
            border-radius: 0 !important;
          }

          .print-controls {
            display: none !important;
          }
          
          /* Hide anything else in Next.js layout that might interfere */
          .sidebar, .top-header {
            display: none !important;
          }
        }
      ` }} />
    </div>
  );
}
