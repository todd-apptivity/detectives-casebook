import { useState } from 'react';
import { Link } from 'react-router-dom';
import { normalizeEventDate, resolveDisplay } from './Case7EventScheduler.helpers';

export default function Case7EventScheduler() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [scheduled, setScheduled] = useState('');

  const handleSchedule = () => {
    if (!date || !time) return;
    setScheduled(normalizeEventDate(date, time));
  };

  const display = resolveDisplay(scheduled);

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Event Scheduler</h1>
      <p className="lead">Pick a date and time for an event.</p>
      <aside className="info-note">
        <strong>Try these to see what happens:</strong>
        <ul>
          <li>Pick noon (12:00) as the time.</li>
          <li>Schedule more than one event in a row, changing the inputs between clicks.</li>
          <li>Leave this page (click "Back to cases") and come back.</li>
        </ul>
      </aside>
      <label>
        <span>Date</span>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        <span>Time</span>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </label>
      <button type="button" onClick={handleSchedule}>Schedule</button>
      {display && <div className="success">{display}</div>}
    </div>
  );
}
