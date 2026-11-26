import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Modal } from '../../components/common/Modal';
import {
  Building2,
  Plus,
  Mail,
  Phone,
  Globe,
  MapPin,
  Users,
  Award,
  ExternalLink,
  Edit2
} from 'lucide-react';

export const TpoCompanies = () => {
  const { companies, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: '',
    industry: 'Software & Technology',
    website: 'https://',
    hrContact: '',
    email: '',
    phone: '',
    address: 'Bengaluru / Kolkata',
    avgPackage: '8.5 LPA',
    description: ''
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newCompany.name || !newCompany.hrContact) {
      addToast('Please fill all mandatory company details', 'error');
      return;
    }

    const db = storage.getDatabase();
    const created = {
      ...newCompany,
      id: `comp-${Date.now().toString().slice(-4)}`,
      hiresLastYear: 0,
      status: 'Active Tier 2'
    };
    db.companies.push(created);
    storage.saveDatabase(db);
    refreshData();

    setAddModalOpen(false);
    setNewCompany({
      name: '',
      industry: 'Software & Technology',
      website: 'https://',
      hrContact: '',
      email: '',
      phone: '',
      address: 'Bengaluru / Kolkata',
      avgPackage: '8.5 LPA',
      description: ''
    });
    addToast(`Added ${created.name} to institutional corporate directory!`, 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Companies Directory' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Corporate Partners Directory</h1>
          <p className="page-subtitle">
            Manage recruiting organizations, HR liaisons, past recruitment history, and package bands.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setAddModalOpen(true)}>
          <Plus size={14} /> Add Company
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 32 }}>
        {companies.map((comp) => (
          <div key={comp.id} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: 16,
                    border: '1px solid var(--color-border)'
                  }}>
                    {comp.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--color-dark-blue)', margin: 0 }}>
                      {comp.name}
                    </h3>
                    <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>{comp.industry}</div>
                  </div>
                </div>
                <span className="badge badge-primary">{comp.status}</span>
              </div>

              <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                {comp.description}
              </p>

              <div style={{
                backgroundColor: 'var(--color-surface-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 12px',
                fontSize: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 5
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users size={13} color="var(--color-text-muted)" />
                  <span>HR Lead: <strong>{comp.hrContact}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={13} color="var(--color-text-muted)" />
                  <span>{comp.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Award size={13} color="var(--color-primary)" />
                  <span>Avg Package: <strong>{comp.avgPackage}</strong> • Hires (2024): {comp.hiresLastYear}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, paddingTop: 10, borderTop: '1px solid var(--color-border-subtle)' }}>
              <a
                href={comp.website}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ flex: 1, gap: 4 }}
              >
                <ExternalLink size={12} /> Visit Site
              </a>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => addToast(`Opening history for ${comp.name}`, 'info')}
              >
                History
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Company Modal */}
      {addModalOpen && (
        <Modal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          title="Register New Recruiting Organization"
          maxWidth={540}
        >
          <form onSubmit={handleAddSubmit}>
            <div className="form-group">
              <label className="form-label">Company Name <span className="required">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Oracle India"
                required
                value={newCompany.name}
                onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Industry Domain</label>
                <input
                  type="text"
                  className="form-control"
                  value={newCompany.industry}
                  onChange={(e) => setNewCompany({ ...newCompany, industry: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Website URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={newCompany.website}
                  onChange={(e) => setNewCompany({ ...newCompany, website: e.target.value })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">HR Liaison Contact Name <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Neha Gupta"
                  required
                  value={newCompany.hrContact}
                  onChange={(e) => setNewCompany({ ...newCompany, hrContact: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">HR Email Address <span className="required">*</span></label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="campus@company.com"
                  required
                  value={newCompany.email}
                  onChange={(e) => setNewCompany({ ...newCompany, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Average Expected Package</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 10.5 LPA"
                value={newCompany.avgPackage}
                onChange={(e) => setNewCompany({ ...newCompany, avgPackage: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company Description</label>
              <textarea
                className="form-textarea"
                placeholder="Overview of hiring history and corporate profile..."
                value={newCompany.description}
                onChange={(e) => setNewCompany({ ...newCompany, description: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setAddModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save &amp; Register Company
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
