import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Case5NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = () => {
    setSuccess(true);
    setEmail('');
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Newsletter Signup</h1>
      <p className="lead">Subscribe with your email.</p>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <button type="button">Subscribe</button>
      </form>
      {success && <div className="success">Subscribed! Check your inbox to confirm.</div>}
    </div>
  );
}
