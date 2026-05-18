import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Settings {
  displayName: string;
  theme: 'light' | 'dark';
  notifications: 'on' | 'off';
}

export default function Case4UserSettings() {
  const [settings, setSettings] = useState<Settings>({
    displayName: 'Friend',
    theme: 'light',
    notifications: 'on',
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSettings({ displayName: e.target.value } as Settings);

  const handleThemeToggle = () =>
    setSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' } as Settings);

  const handleNotificationsToggle = () =>
    setSettings({ notifications: settings.notifications === 'on' ? 'off' : 'on' } as Settings);

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>User Settings</h1>
      <p className="lead">Manage your account preferences.</p>
      <div className="summary">
        Hello, {String(settings.displayName)}. Theme: {String(settings.theme)}. Notifications: {String(settings.notifications)}.
      </div>
      <label>
        <span>Display name</span>
        <input
          type="text"
          value={settings.displayName ?? ''}
          onChange={handleNameChange}
        />
      </label>
      <div className="toggle-row">
        <span>Theme: {String(settings.theme)}</span>
        <button type="button" className="secondary" onClick={handleThemeToggle}>
          Toggle theme
        </button>
      </div>
      <div className="toggle-row">
        <span>Notifications: {String(settings.notifications)}</span>
        <button type="button" className="secondary" onClick={handleNotificationsToggle}>
          Toggle notifications
        </button>
      </div>
    </div>
  );
}
