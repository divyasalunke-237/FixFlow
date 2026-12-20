
import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Clock,
  RefreshCw,
  CheckCircle
} from 'lucide-react';

const Reports = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/issues');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to load reports');
        }

        setIssues(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  const total = issues.length;
  const open = issues.filter(issue => issue.status === 'Open').length;
  const inProgress = issues.filter(issue => issue.status === 'In Progress').length;
  const resolved = issues.filter(issue => issue.status === 'Resolved').length;

  const reports = [
    { label: 'Total Issues', value: total, icon: <ClipboardList />, color: 'navy' },
    { label: 'Open Issues', value: open, icon: <Clock />, color: 'red' },
    { label: 'In Progress', value: inProgress, icon: <RefreshCw />, color: 'amber' },
    { label: 'Resolved', value: resolved, icon: <CheckCircle />, color: 'green' },
  ];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Reports</h1>
          <p>Overview of issue management statistics.</p>
        </div>
      </div>

      {loading ? (
        <p>Loading reports...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            {reports.map((report) => (
              <div className="stat-card" key={report.label}>
                <div className={`stat-icon ${report.color}`}>
                  {report.icon}
                </div>
                <p>{report.label}</p>
                <h2>{report.value}</h2>
              </div>
            ))}
          </div>

          <div className="section-card">
            <h2>Issue Summary</h2>
            <p>Current issue distribution</p>

            <div className="report-row">
              <span>Open</span>
              <strong>{open} issues</strong>
            </div>

            <div className="report-row">
              <span>In Progress</span>
              <strong>{inProgress} issues</strong>
            </div>

            <div className="report-row">
              <span>Resolved</span>
              <strong>{resolved} issues</strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;
