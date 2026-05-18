import { useState } from 'react';
import { Link } from 'react-router-dom';

function recursiveSum(arr: number[], i: number): number {
  return arr[i] + recursiveSum(arr, i + 1);
}

interface Report {
  sum: number;
  average: number;
  max: number;
  min: number;
}

export default function Case3ReportGenerator() {
  const [input, setInput] = useState('');
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = () => {
    setError('');
    setReport(null);
    const nums = input
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
    if (nums.length === 0) {
      setError('Enter at least one number.');
      return;
    }
    try {
      const sum = recursiveSum(nums, 0);
      const average = sum / nums.length;
      const max = Math.max(...nums);
      const min = Math.min(...nums);
      setReport({ sum, average, max, min });
    } catch (e) {
      console.error(e);
      setError('Report failed to generate');
    }
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Report Generator</h1>
      <p className="lead">Comma-separated numbers in, summary out.</p>
      <label>
        <span>Numbers</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="1, 2, 3, 4, 5"
        />
      </label>
      <button type="button" onClick={handleGenerate}>Generate Report</button>
      {error && <div className="error">{error}</div>}
      {report && (
        <div className="success">
          <div>Sum: {report.sum}</div>
          <div>Average: {report.average}</div>
          <div>Max: {report.max}</div>
          <div>Min: {report.min}</div>
        </div>
      )}
    </div>
  );
}
