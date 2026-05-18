import { Link } from 'react-router-dom';

const cases = [
  { path: '/profile-saver', name: 'Profile Saver', desc: 'A form to update your name and email.' },
  { path: '/contact-form', name: 'Contact Form', desc: 'Send a message to support.' },
  { path: '/report-generator', name: 'Report Generator', desc: 'Build a summary report from a list of numbers.' },
  { path: '/user-settings', name: 'User Settings', desc: 'Manage your account preferences.' },
  { path: '/newsletter-signup', name: 'Newsletter Signup', desc: 'Subscribe with your email.' },
  { path: '/todo-list', name: 'Todo List', desc: 'Track your daily tasks.' },
  { path: '/event-scheduler', name: 'Event Scheduler', desc: 'Pick a date and time for an event.' },
];

export default function Home() {
  return (
    <div className="home">
      <h1>The Detective's Casebook</h1>
      <p className="subtitle">Seven mini-apps. Each one has exactly one problem. Find it, diagnose it, fix it.</p>
      <ul className="case-list">
        {cases.map((c) => (
          <li key={c.path}>
            <Link to={c.path}>{c.name}</Link>
            <span className="desc">{c.desc}</span>
          </li>
        ))}
      </ul>
      <footer>When you're stuck, see HINTS.md in the project files.</footer>
    </div>
  );
}
