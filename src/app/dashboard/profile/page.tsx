export default function Profile() {
  return (
    <div className="dashboard-content animate-fade-up delay-100">
      <h1 className="page-title">User Profile</h1>
      
      <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
        {/* Profile Info Card */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="avatar" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>A</div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.25rem' }}>Admin User</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Super Admin</p>
              <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', marginTop: '1rem', fontSize: '0.875rem' }}>
                Change Avatar
              </button>
            </div>
          </div>

          <form action="#">
            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label" htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" className="input-field" defaultValue="Admin" />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" className="input-field" defaultValue="User" />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="email">Email Address</label>
              <input type="email" id="email" className="input-field" defaultValue="admin@citycare.com" />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" className="input-field" defaultValue="+1 (555) 123-4567" />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="role">Role / Position</label>
              <input type="text" id="role" className="input-field" defaultValue="Super Admin" readOnly style={{ backgroundColor: 'var(--background)', color: 'var(--text-muted)' }} />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Save Changes
            </button>
          </form>
        </div>

        {/* Security & Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Security Settings</h3>
            
            <form action="#">
              <div className="input-group">
                <label className="input-label" htmlFor="currentPassword">Current Password</label>
                <input type="password" id="currentPassword" className="input-field" placeholder="••••••••" />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="newPassword">New Password</label>
                <input type="password" id="newPassword" className="input-field" placeholder="Create a new password" />
              </div>
              
              <button type="submit" className="btn btn-outline" style={{ marginTop: '0.5rem' }}>
                Update Password
              </button>
            </form>
          </div>
          
          <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--accent)' }}>Danger Zone</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <button className="btn" style={{ backgroundColor: 'var(--accent)', color: 'white' }}>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
