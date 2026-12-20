
import React, { useState, useEffect } from 'react';

const MyIssues = () => {
  const [myIssues, setMyIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyIssues = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/issues');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to load issues');
        }

        const assignedIssues = result.data.filter(
          issue => (issue.assignedTo || '').trim().toLowerCase() === 'divya'
        );

        setMyIssues(assignedIssues);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyIssues();
  }, []);

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>My Issues</h1>
          <p>Issues assigned to you.</p>
        </div>
      </div>

      <div className="section-card">
        {loading ? (
          <p>Loading your issues...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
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
                {myIssues.length > 0 ? (
                  myIssues.map((issue) => (
                    <tr key={issue._id}>
                      <td>ISS-{issue._id.slice(-6).toUpperCase()}</td>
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
                    <td colSpan="4">No issues assigned to you.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyIssues;
