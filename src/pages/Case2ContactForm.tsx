import { useState } from 'react';
import { Link } from 'react-router-dom';

type Status = 'idle' | 'loading' | 'success' | 'failed';

export default function Case2ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) {
        setStatus('failed');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('failed');
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Contact Form</h1>
      <p className="lead">Send a message to support.</p>
      <form onSubmit={handleSubmit}>
        <label>
          <span>Name</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          <span>Message</span>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
        </label>
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Send'}
        </button>
      </form>
      {status === 'success' && <div className="success">Thanks! We'll be in touch.</div>}
      {status === 'failed' && <div className="toast">Message could not be sent</div>}
    </div>
  );
}
