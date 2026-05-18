import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Case7EventScheduler() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [scheduled, setScheduled] = useState('');

  const handleSchedule = () => {
    if (!date || !time) return;
    const d = new Date(date);
    const weekday = d.toLocaleDateString('en-US', { weekday: 'long' });
    const month = d.toLocaleDateString('en-US', { month: 'long' });
    const day = d.getDate();
    const [hh, mm] = time.split(':').map(Number);
    const t = new Date();
    t.setHours(hh, mm, 0, 0);
    const timeStr = t.toLocaleTimeString('en-US');
    setScheduled(`Event scheduled for ${weekday}, ${month} ${day} at ${timeStr}`);
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Event Scheduler</h1>
      <p className="lead">Pick a date and time for an event.</p>
      <label>
        <span>Date</span>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        <span>Time</span>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </label>
      <button type="button" onClick={handleSchedule}>Schedule</button>
      {scheduled && <div className="success">{scheduled}</div>}
    </div>
  );
}
