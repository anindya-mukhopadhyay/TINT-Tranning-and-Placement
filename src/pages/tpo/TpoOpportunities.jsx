import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Modal } from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  Briefcase,
  Plus,
  Users,
  Calendar,
  Building2,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Filter,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const TpoOpportunities = () => {
  const { opportunities, companies, storage, refreshData } = useAppData();
  const { addToast } = useToast();

  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState(1);

  // Wizard state
  const [formData, setFormData] = useState({
    companyName: 'Amazon Web Services',
    jobRole: 'Associate Cloud Engineer',
    jobDescription: 'Build scalable cloud computing services and developer runtimes for global clients.',
    ctc: '14.50 LPA',
    stipend: '₹55,000 / month',
    jobLocation: 'Bengaluru / Hyderabad',
    workMode: 'Hybrid',
    jobType: 'Full-Time + Internship',
    applicationDeadline: '2025-01-30',
    vacancies: 10,
    requiredCgpa: 7.5,
    tenthPercentCriteria: 70.0,
    twelfthPercentCriteria: 70.0,
    backlogCriteria: 'No Active Backlogs',
    passingYear: 2025,
    eligibleDepartments: ['CSE', 'IT', 'ECE'],
    requiredSkills: 'Linux, Networking, Python, Data Structures',
    selectionProcess: 'Online Test, Technical Round 1, Technical Round 2, HR Round'
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();

    const newOpp = {
      companyName: formData.companyName,
      jobRole: formData.jobRole,
      jobDescription: formData.jobDescription,
      ctc: formData.ctc,
      ctcNumber: parseFloat(formData.ctc) || 10.0,
      stipend: formData.stipend,
      jobLocation: formData.jobLocation,
      workMode: formData.workMode,
      jobType: formData.jobType,
      applicationDeadline: formData.applicationDeadline,
      vacancies: parseInt(formData.vacancies) || 5,
      requiredCgpa: parseFloat(formData.requiredCgpa),
      tenthPercentCriteria: parseFloat(formData.tenthPercentCriteria),
      twelfthPercentCriteria: parseFloat(formData.twelfthPercentCriteria),
      backlogCriteria: formData.backlogCriteria,
      passingYear: parseInt(formData.passingYear) || 2025,
      eligibleDepartments: formData.eligibleDepartments,
      requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()),
      selectionProcess: formData.selectionProcess.split(',').map(s => s.trim()),
      status: 'Published'
    };

    storage.createOpportunity(newOpp);
    refreshData();
    setWizardOpen(false);
    setStep(1);
    addToast(`Opportunity for ${newOpp.companyName} published successfully to student portal!`, 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Job Opportunities' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Placement Opportunities &amp; Drives Catalog</h1>
          <p className="page-subtitle">
            Create, audit, publish, and manage job openings across batch 2025 recruitment partners.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setWizardOpen(true)}>
          <Plus size={14} /> Create New Opportunity
        </button>
      </div>

      {/* Opportunities List */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <Briefcase size={16} color="var(--color-primary)" /> Published Opportunities ({opportunities.length})
          </span>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
            All Active Openings Visible to Eligible Students
          </span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Company &amp; Role</th>
                <th>Package CTC</th>
                <th>Location &amp; Mode</th>
                <th>Eligibility Mandate</th>
                <th>Deadline</th>
                <th>Applicants Pool</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((opp) => (
                <tr key={opp.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--color-dark-blue)' }}>{opp.companyName}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{opp.jobRole}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{opp.ctc}</span>
                  </td>
                  <td>
                    <div>{opp.jobLocation}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{opp.workMode}</div>
                  </td>
                  <td>
                    <div>Min {opp.requiredCgpa} CGPA</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      {(opp.eligibleDepartments || []).join(', ')}
                    </div>
                  </td>
                  <td>{opp.applicationDeadline}</td>
                  <td>
                    <span className="badge badge-primary" style={{ gap: 4 }}>
                      <Users size={11} /> {opp.applicantsCount || 0} Applied
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={opp.status} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      <Link to="/tpo/applications" className="btn btn-secondary btn-sm" title="View Applicants">
                        <Users size={13} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-Step Opportunity Creation Wizard Modal */}
      {wizardOpen && (
        <Modal
          isOpen={wizardOpen}
          onClose={() => setWizardOpen(false)}
          title={`Create Placement Opportunity — Step ${step} of 4`}
          maxWidth={640}
        >
          <div style={{ marginBottom: 16 }}>
            {/* Step Indicators */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  style={{
                    flex: 1,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: step >= s ? 'var(--color-primary)' : 'var(--color-border)'
                  }}
                />
              ))}
            </div>

            {step === 1 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Step 1: Company &amp; Role Logistics</h4>
                <div className="form-group">
                  <label className="form-label">Recruiting Company <span className="required">*</span></label>
                  <select
                    className="form-select"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  >
                    {companies.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                    <option value="Adobe Systems">Adobe Systems</option>
                    <option value="Goldman Sachs">Goldman Sachs</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Job Role Title <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    value={formData.jobRole}
                    onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                  />
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Job Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.jobLocation}
                      onChange={(e) => setFormData({ ...formData, jobLocation: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Work Mode</label>
                    <select
                      className="form-select"
                      value={formData.workMode}
                      onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}
                    >
                      <option value="Hybrid">Hybrid</option>
                      <option value="Onsite">Onsite</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                  <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                    Next: Compensation &amp; Deadlines <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Step 2: Compensation &amp; Timelines</h4>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Annual CTC Package (LPA) <span className="required">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={formData.ctc}
                      onChange={(e) => setFormData({ ...formData, ctc: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Monthly Internship Stipend</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.stipend}
                      onChange={(e) => setFormData({ ...formData, stipend: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Application Deadline <span className="required">*</span></label>
                    <input
                      type="date"
                      className="form-control"
                      required
                      value={formData.applicationDeadline}
                      onChange={(e) => setFormData({ ...formData, applicationDeadline: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Total Vacancies</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.vacancies}
                      onChange={(e) => setFormData({ ...formData, vacancies: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>
                    Next: Academic Criteria <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Step 3: Academic Eligibility Thresholds</h4>
                <div className="grid-3">
                  <div className="form-group">
                    <label className="form-label">Minimum CGPA <span className="required">*</span></label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      required
                      value={formData.requiredCgpa}
                      onChange={(e) => setFormData({ ...formData, requiredCgpa: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Min 10th %</label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      value={formData.tenthPercentCriteria}
                      onChange={(e) => setFormData({ ...formData, tenthPercentCriteria: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Min 12th %</label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      value={formData.twelfthPercentCriteria}
                      onChange={(e) => setFormData({ ...formData, twelfthPercentCriteria: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Backlog Criteria</label>
                    <select
                      className="form-select"
                      value={formData.backlogCriteria}
                      onChange={(e) => setFormData({ ...formData, backlogCriteria: e.target.value })}
                    >
                      <option value="No Active Backlogs">No Active Backlogs</option>
                      <option value="Max 1 Active Backlog">Max 1 Active Backlog</option>
                      <option value="Backlogs Allowed">Backlogs Allowed</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Graduating Batch</label>
                    <input
                      type="number"
                      className="form-control"
                      disabled
                      value={formData.passingYear}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => setStep(4)}>
                    Next: Review &amp; Publish <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Step 4: Review &amp; Publish Drive</h4>
                <div style={{
                  padding: 16,
                  backgroundColor: 'var(--color-surface-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  marginBottom: 16
                }}>
                  <div><strong>Company:</strong> {formData.companyName}</div>
                  <div><strong>Role:</strong> {formData.jobRole}</div>
                  <div><strong>Package:</strong> {formData.ctc}</div>
                  <div><strong>Min Criteria:</strong> CGPA &gt;= {formData.requiredCgpa}, 10th &gt;= {formData.tenthPercentCriteria}%, {formData.backlogCriteria}</div>
                  <div><strong>Eligible Branches:</strong> {formData.eligibleDepartments.join(', ')}</div>
                </div>

                <div className="form-group">
                  <label className="form-label">Selection Process Stages</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.selectionProcess}
                    onChange={(e) => setFormData({ ...formData, selectionProcess: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setStep(3)}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleCreateSubmit}>
                    <CheckCircle2 size={14} /> Confirm &amp; Publish to Students
                  </button>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
