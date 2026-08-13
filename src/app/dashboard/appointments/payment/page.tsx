"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "../../dashboard.css";

export default function PaymentPage() {
  const router = useRouter();
  const [appointmentData, setAppointmentData] = useState<any>(null);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    // Retrieve appointment data from local storage
    const data = localStorage.getItem('pendingAppointment');
    if (data) {
      setAppointmentData(JSON.parse(data));
    } else {
      // If no data, redirect back
      router.push('/dashboard/appointments');
    }
  }, [router]);

  const handlePay = () => {
    if (!selectedMethod) return;
    setIsProcessing(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Save billing record to local storage to show in Billing page
      const newBill = {
        invoiceId: `INV-00${Math.floor(100 + Math.random() * 900)}`,
        patient: appointmentData.patient,
        date: new Date().toISOString().split('T')[0],
        amount: `RM ${appointmentData.fee}`,
        status: "Paid"
      };
      const existingBills = JSON.parse(localStorage.getItem('newBills') || '[]');
      localStorage.setItem('newBills', JSON.stringify([...existingBills, newBill]));

      // Clean up storage
      localStorage.removeItem('pendingAppointment');
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!appointmentData) return;
    
    const receiptContent = `
CITY HEALTHCARE - OFFICIAL RECEIPT
===================================
Receipt ID: REC-${Math.floor(100000 + Math.random() * 900000)}
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

PATIENT DETAILS:
Name: ${appointmentData.patient}

APPOINTMENT DETAILS:
Appointment ID: ${appointmentData.id}
Doctor: ${appointmentData.doctor}
Department: ${appointmentData.department}
Appointment Date: ${appointmentData.date}
Appointment Time: ${appointmentData.time}

PAYMENT DETAILS:
Payment Method: ${selectedMethod}
Total Amount Paid: RM ${appointmentData.fee}
Status: PAID

Thank you for choosing City Healthcare!
===================================
    `.trim();

    const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Receipt_${appointmentData.id}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!appointmentData) return null;

  if (isSuccess) {
    return (
      <div className="dashboard-content animate-fade-up delay-100" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
        <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(39, 201, 63, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#27c93f' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
          
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>Payment Successful!</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Your appointment with {appointmentData.doctor} has been confirmed.</p>
          
          <div style={{ width: '100%', background: 'var(--background)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', textAlign: 'left', marginTop: '1rem' }}>
            <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Amount Paid</span>
              <span style={{ fontWeight: 600 }}>RM {appointmentData.fee}</span>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Payment Method</span>
              <span style={{ fontWeight: 600 }}>{selectedMethod}</span>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Appointment ID</span>
              <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{appointmentData.id}</span>
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '1rem' }}>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleDownload}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
              Download
            </button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={handlePrint}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
              Print
            </button>
          </div>
          
          <button className="btn btn-outline" style={{ width: '100%', marginTop: '0.5rem' }} onClick={() => router.push('/dashboard/appointments')}>
            Return to Appointments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-content animate-fade-up delay-100" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 className="page-title">Checkout Payment</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        
        {/* Payment Methods */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Select Payment Method</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { id: 'fpx', name: 'FPX (Online Banking)', icon: '🏦' },
              { id: 'tng', name: "Touch 'n Go eWallet", icon: '💳' },
              { id: 'grabpay', name: 'GrabPay', icon: '📱' },
              { id: 'maybank2u', name: 'Maybank2u', icon: '🟡' },
              { id: 'card', name: 'Credit / Debit Card', icon: '💳' },
            ].map((method) => (
              <div 
                key={method.id}
                onClick={() => setSelectedMethod(method.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  border: `2px solid ${selectedMethod === method.name ? 'var(--primary)' : 'var(--border-color)'}`,
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: selectedMethod === method.name ? 'var(--primary-light)' : 'transparent',
                  color: selectedMethod === method.name ? 'white' : 'var(--text-primary)'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{method.icon}</span>
                <span style={{ fontWeight: 500 }}>{method.name}</span>
                {selectedMethod === method.name && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 'auto' }}>
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="card" style={{ padding: '2rem', height: 'fit-content', position: 'sticky', top: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Order Summary</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Patient</span>
              <span style={{ fontWeight: 500 }}>{appointmentData.patient}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Doctor</span>
              <span style={{ fontWeight: 500 }}>{appointmentData.doctor}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Date</span>
              <span style={{ fontWeight: 500 }}>{appointmentData.date}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Consultation Fee</span>
              <span style={{ fontWeight: 500 }}>RM {appointmentData.fee}</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>Total Due</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>RM {appointmentData.fee}</span>
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', opacity: (!selectedMethod || isProcessing) ? 0.7 : 1 }}
            disabled={!selectedMethod || isProcessing}
            onClick={handlePay}
          >
            {isProcessing ? 'Processing Payment...' : `Pay RM ${appointmentData.fee}`}
          </button>
        </div>

      </div>
    </div>
  );
}
