
import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Clock,
  RefreshCw,
  CheckCircle,
  ArrowUpRight
} from 'lucide-react';

const Dashboard = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/issues');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to load issues');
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

  const stats = [
    {
      title: 'Total Issues',
      value: issues.length,
      icon: <ClipboardList />,
      color: 'navy'
    },
    {
      title: 'Open Issues',
      value: issues.filter(issue => issue.status === 'Open').length,
      icon: <Clock />,
      color: 'red'
    },
    {
      title: 'In Progress',
      value: issues.filter(issue => issue.status === 'In Progress').length,
      icon: <RefreshCw />,
      color: 'amber'
    },
    {
      title: 'Resolved',
      value: issues.filter(issue => issue.status === 'Resolved').length,
      icon: <CheckCircle />,
      color: 'green'
    }
  ];

  const recentIssues = [...issues].slice(0, 5);

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your issue overview.</p>
        </div>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            {stats.map((item) => (
              <div className="stat-card" key={item.title}>
                <div className={`stat-icon ${item.color}`}>
                  {item.icon}
                </div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <span>
                  <ArrowUpRight size={15} /> Issue overview
                </span>
              </div>
            ))}
          </div>

          <div className="section-card">
            <div className="section-heading">
              <div>
                <h2>Recent Issues</h2>
                <p>Latest reported issues</p>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Issue ID</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentIssues.length > 0 ? (
                    recentIssues.map((issue) => (
                      <tr key={issue._id}>
                        <td>
                          ISS-{issue._id.slice(-6).toUpperCase()}
                        </td>
                        <td>{issue.title}</td>
                        <td>
                          <span className={`priority ${issue.priority.toLowerCase()}`}>
                            {issue.priority}
                          </span>
                        </td>
                        <td>
                          <span className={`status ${issue.status.toLowerCase().replace(' ', '-')}`}>
                            {issue.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No issues reported yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
