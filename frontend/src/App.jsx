import { useEffect, useState } from 'react';
import { Activity, Plus, Search, Trash2, X } from 'lucide-react';
import {
  fetchIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
} from './services/api';

const STATUS_OPTIONS = ['Open', 'Investigating', 'Resolved'];
const SEVERITY_OPTIONS = ['Critical', 'High', 'Medium', 'Low'];

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');

  const [form, setForm] = useState({
    title: '',
    service: '',
    severity: 'Medium',
    description: '',
  });

  const loadIncidents = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await fetchIncidents({
        search: search || undefined,
        status: statusFilter,
        severity: severityFilter,
      });
      setIncidents(data);
    } catch {
      setError('Could not connect to backend API. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncidents();
  }, [search, statusFilter, severityFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.service.trim()) return;
    try {
      await createIncident(form);
      setForm({ title: '', service: '', severity: 'Medium', description: '' });
      setShowForm(false);
      loadIncidents();
    } catch {
      setError('Failed to create incident.');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateIncident(id, { status });
      loadIncidents();
    } catch {
      setError('Failed to update incident status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteIncident(id);
      loadIncidents();
    } catch {
      setError('Failed to delete incident.');
    }
  };

  const openCount = incidents.filter((i) => i.status === 'Open').length;
  const investigatingCount = incidents.filter((i) => i.status === 'Investigating').length;
  const resolvedCount = incidents.filter((i) => i.status === 'Resolved').length;

  return (
    <div className="app-container">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={24} />
          </div>
          <div>
            <h1>IncidentPulse</h1>
            <p>Cloud & Service Outage Tracker</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Cancel' : 'Report Incident'}
        </button>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Incidents</div>
          <div className="stat-value">{incidents.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Open</div>
          <div className="stat-value" style={{ color: '#ef4444' }}>{openCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Investigating</div>
          <div className="stat-value" style={{ color: '#f59e0b' }}>{investigatingCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Resolved</div>
          <div className="stat-value" style={{ color: '#10b981' }}>{resolvedCount}</div>
        </div>
      </div>

      {showForm && (
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Incident title (e.g., API Gateway Timeout)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Affected service (e.g., Auth Service)"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              required
            />
            <select
              value={form.severity}
              onChange={(e) => setForm({ ...form, severity: e.target.value })}
            >
              {SEVERITY_OPTIONS.map((sev) => (
                <option key={sev} value={sev}>{sev}</option>
              ))}
            </select>
          </div>
          <textarea
            rows="2"
            placeholder="Brief description of impact or root cause..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ marginBottom: '0.85rem' }}
          />
          <button type="submit" className="btn btn-primary">Create Incident</button>
        </form>
      )}

      <div className="controls">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by title or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
        <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
          <option value="All">All Severities</option>
          {SEVERITY_OPTIONS.map((sev) => (
            <option key={sev} value={sev}>{sev}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="empty-state">Loading incidents...</div>
      ) : incidents.length === 0 ? (
        <div className="empty-state">No incidents found. Click "Report Incident" to add one.</div>
      ) : (
        <div className="incident-list">
          {incidents.map((item) => (
            <div key={item._id} className="incident-card">
              <div className="incident-info">
                <h3>{item.title}</h3>
                <div className="incident-meta">
                  <span className={`badge sev-${item.severity}`}>{item.severity}</span>
                  <span>Service: <strong>{item.service}</strong></span>
                  <span>•</span>
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                {item.description && <p className="incident-desc">{item.description}</p>}
              </div>
              <div className="incident-actions">
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item._id, e.target.value)}
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                <button
                  className="btn-icon"
                  title="Delete incident"
                  onClick={() => handleDelete(item._id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}