
import React, { useState, useEffect } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/issues';

const AllIssues = () => {
  const [issues, setIssues] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const emptyForm = {
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    status: 'Open',
    assignedTo: 'Unassigned'
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch issues from MongoDB through the backend
  const fetchIssues = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to fetch issues');
      }

      setIssues(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(search.toLowerCase()) ||
      issue._id.toLowerCase().includes(search.toLowerCase());

    return matchesSearch &&
      (statusFilter === 'All' || issue.status === statusFilter) &&
      (priorityFilter === 'All' || issue.priority === priorityFilter);
  });

  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowForm(true);
  };

  const openEditForm = (issue) => {
    setEditingId(issue._id);
    setForm({
      title: issue.title,
      description: issue.description || '',
      category: issue.category || '',
      priority: issue.priority,
      status: issue.status,
      assignedTo: issue.assignedTo || 'Unassigned'
    });
    setShowForm(true);
  };

  // Create or update issue
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      alert('Please enter the issue title and description.');
      return;
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to save issue');
      }

      setShowForm(false);
      setForm({ ...emptyForm });
      setEditingId(null);
      await fetchIssues();
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete issue
  const deleteIssue = async (id) => {
    if (!window.confirm('Are you sure you want to delete this issue?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to delete issue');
      }

      await fetchIssues();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="issues-page">
      <div className="page-heading">
        <div>
          <h1>All Issues</h1>
          <p>Manage, track and resolve reported issues.</p>
        </div>

        <button className="primary-btn" onClick={openAddForm}>
          <Plus size={18} /> Add Issue
        </button>
      </div>

      <div className="section-card">
        <div className="filters-row">
          <div className="issue-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search issues..."
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {loading ? (
          <p>Loading issues...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Issue ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredIssues.length > 0 ? (
                  filteredIssues.map((issue) => (
                    <tr key={issue._id}>
                      <td>ISS-{issue._id.slice(-6).toUpperCase()}</td>
                      <td>{issue.title}</td>
                      <td>{issue.category}</td>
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
                      <td>
                        <div className="action-buttons">
                          <button onClick={() => openEditForm(issue)} title="Edit">
                            <Pencil size={16} />
                          </button>
                          <button onClick={() => deleteIssue(issue._id)} title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No issues found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editingId ? 'Edit Issue' : 'Create New Issue'}</h2>

            <form onSubmit={handleSubmit}>
              <label>Issue Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Enter issue title"
                required
              />

              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the issue"
                required
              />

              <label>Category</label>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Enter category"
              />

              <label>Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>

              <label>Assigned To</label>
              <input
                value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                placeholder="Enter assignee"
              />

              <div className="modal-actions">
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId ? 'Save Changes' : 'Create Issue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllIssues;
