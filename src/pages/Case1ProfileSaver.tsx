import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Case1ProfileSaver() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSave = () => {
    const saved: any = { name, email };
    setMessage(`Profile saved: ${saved.user.name} (${saved.user.email})`);
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Profile Saver</h1>
      <p className="lead">Update your name and email.</p>
      <label>
        <span>Name</span>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        <span>Email</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="button" onClick={handleSave}>Save Profile</button>
      {message && <div className="success">{message}</div>}
    </div>
  );
}
