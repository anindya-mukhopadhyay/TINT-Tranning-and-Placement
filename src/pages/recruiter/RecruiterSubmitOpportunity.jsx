import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Send, Building2, FileText, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export const RecruiterSubmitOpportunity = () => {
  const { storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState('Google India');
  const [hrName, setHrName] = useState('Anandita Sen');
  const [email, setEmail] = useState('anandita.recruiter@google.com');
  const [role, setRole] = useState('Software Engineering Specialist');
  const [ctc, setCtc] = useState('32.00 LPA');
  const [stipend, setStipend] = useState('₹1,25,000 / month');
  const [minCgpa, setMinCgpa] = useState('8.5');
  const [maxBacklogs, setMaxBacklogs] = useState('0');
  const [vacancies, setVacancies] = useState('6');
  const [deadline, setDeadline] = useState('2025-02-28');
  const [eligibleBranches, setEligibleBranches] = useState(['CSE', 'IT']);
  const [jobDescription, setJobDescription] = useState('Architect large-scale distributed systems and cloud services for global Google services.');

  const handleSubmit = (e) => {
    e.preventDefault();

    const submission = {
      companyName,
      hrName,
      email,
      role,
      ctc,
      stipend,
      minCgpa: parseFloat(minCgpa),
      maxBacklogs: parseInt(maxBacklogs),
      vacancies: parseInt(vacancies),
      deadline,
      eligibleBranches,
      jobDescription,
      jdDocument: `${companyName.replace(/\s+/g, '_')}_JD_2025.pdf`
    };

    storage.submitCorridorOpportunity(submission);
    refreshData();

    addToast(`Opportunity proposal for ${companyName} submitted to TPO Opportunity Corridor!`, 'success');
    navigate('/recruiter/dashboard');
  };

  const handleBranchToggle = (branch) => {
    if (eligibleBranches.includes(branch)) {
      setEligibleBranches(eligibleBranches.filter(b => b !== branch));
    } else {
      setEligibleBranches([...eligibleBranches, branch]);
    }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Recruiter Portal', path: '/recruiter/dashboard' }, { label: 'Submit Opportunity' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Submit Campus Recruitment Opportunity</h1>
          <p className="page-subtitle">
            Provide job specifications, compensation packages, and eligibility criteria for TPO review.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 740 }}>
        <div className="card" style={{ padding: 28 }}>
          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Recruiting Organization <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">HR / Liaison Officer Name <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={hrName}
                  onChange={(e) => setHrName(e.target.value)}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Official Work Email <span className="required">*</span></label>
                <input
                  type="email"
                  className="form-control"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Proposed Job Role Title <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Compensation CTC <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={ctc}
                  onChange={(e) => setCtc(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Monthly Internship Stipend</label>
                <input
                  type="text"
                  className="form-control"
                  value={stipend}
                  onChange={(e) => setStipend(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Vacancies (Approx)</label>
                <input
                  type="number"
                  className="form-control"
                  value={vacancies}
                  onChange={(e) => setVacancies(e.target.value)}
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Minimum CGPA Filter</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Max Active Backlogs</label>
                <input
                  type="number"
                  className="form-control"
                  value={maxBacklogs}
                  onChange={(e) => setMaxBacklogs(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Application Deadline</label>
                <input
                  type="date"
                  className="form-control"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
            </div>

            {/* Target Branches */}
            <div className="form-group">
              <label className="form-label">Eligible Engineering Disciplines</label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                {['CSE', 'IT', 'ECE', 'EE', 'ME', 'Civil'].map(branch => (
                  <button
                    type="button"
                    key={branch}
                    className={`btn btn-sm ${eligibleBranches.includes(branch) ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleBranchToggle(branch)}
                  >
                    {branch}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description &amp; Candidate Responsibilities</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 120 }}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>

            <div style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-surface-subtle)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: 20,
              fontSize: 12,
              color: 'var(--color-text-secondary)'
            }}>
              <ShieldCheck size={16} color="var(--color-primary)" style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Submitting this proposal forwards it to the <strong>TPO Opportunity Corridor</strong>. Once approved by the Head TPO, eligible students will receive automatic notifications.
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={15} /> Submit to TPO Opportunity Corridor
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
