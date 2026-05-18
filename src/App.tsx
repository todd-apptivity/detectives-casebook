import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Case1ProfileSaver from './pages/Case1ProfileSaver';
import Case2ContactForm from './pages/Case2ContactForm';
import Case3ReportGenerator from './pages/Case3ReportGenerator';
import Case4UserSettings from './pages/Case4UserSettings';
import Case5NewsletterSignup from './pages/Case5NewsletterSignup';
import Case6TodoList from './pages/Case6TodoList';
import Case7EventScheduler from './pages/Case7EventScheduler';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="home-link">The Detective's Casebook</Link>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile-saver" element={<Case1ProfileSaver />} />
          <Route path="/contact-form" element={<Case2ContactForm />} />
          <Route path="/report-generator" element={<Case3ReportGenerator />} />
          <Route path="/user-settings" element={<Case4UserSettings />} />
          <Route path="/newsletter-signup" element={<Case5NewsletterSignup />} />
          <Route path="/todo-list" element={<Case6TodoList />} />
          <Route path="/event-scheduler" element={<Case7EventScheduler />} />
        </Routes>
      </main>
    </div>
  );
}
