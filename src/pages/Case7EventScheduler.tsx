import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatScheduledEvent } from './Case7EventScheduler.helpers';

export default function Case7EventScheduler() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [scheduled, setScheduled] = useState('');

  const handleSchedule = () => {
    if (!date || !time) return;
    setScheduled(formatScheduledEvent(date, time));
  };

  // Compact month names so the display fits on narrow screens.
  useEffect(() => {
    if (!scheduled) return;
    const compact = scheduled.replace(
      /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/,
      (full) => full.slice(0, 3)
    );
    if (compact !== scheduled) {
      setScheduled(compact);
    }
  }, [scheduled]);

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
      {scheduled && (
        <div
          className="success"
          style={{
            maxWidth: 280,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {scheduled}
        </div>
      )}
    </div>
  );
}
