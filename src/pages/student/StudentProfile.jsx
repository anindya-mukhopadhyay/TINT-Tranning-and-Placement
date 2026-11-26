import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Share2,
  Code,
  Save,
  CheckCircle2,
  Briefcase,
  Award,
  Layers,
  Plus,
  Trash2
} from 'lucide-react';
import { Breadcrumb } from '../../components/common/Breadcrumb';

export const StudentProfile = () => {
  const { students, storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const [formData, setFormData] = useState({
    name: student.name || 'Rahul Sharma',
    dob: student.dob || '2003-05-14',
    gender: student.gender || 'Male',
    phone: student.phone || '+91 98302 44102',
    alternatePhone: '+91 98302 44103',
    email: student.email || 'rahul.sharma@tint.edu.in',
    personalEmail: 'rahul.dev.personal@gmail.com',
    address: student.address || 'BF-142, Salt Lake Sector 1',
    city: 'Kolkata',
    state: 'West Bengal',
    pinCode: '700064',
    linkedin: student.linkedin || 'https://linkedin.com/in/rahul-sharma-tint',
    github: student.github || 'https://github.com/rahul-sharma-dev',
    portfolio: student.portfolio || 'https://rahulsharma.dev',

    // Skills
    skills: student.skills || ['React.js', 'Node.js', 'Java', 'Python', 'SQL', 'Docker'],
    newSkill: '',

    // Placement Preferences
    preferredRoles: 'Software Development Engineer, Full Stack Engineer, Cloud Associate',
    preferredLocations: 'Bengaluru, Hyderabad, Kolkata, Pune',
    workModePreference: 'Hybrid / Flexible',
    relocationPreference: 'Yes, Open to Relocate Anywhere',
    expectedSalary: '8.0 – 14.0 LPA',
    jobTypePreference: 'Full-Time + Internship'
  });

  const [saving, setSaving] = useState(false);

  const handleInputChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (formData.newSkill.trim() && !formData.skills.includes(formData.newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, prev.newSkill.trim()],
        newSkill: ''
      }));
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);

    const updated = {
      ...student,
      name: formData.name,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.pinCode}`,
      linkedin: formData.linkedin,
      github: formData.github,
      portfolio: formData.portfolio,
      skills: formData.skills,
      profileCompletion: 96 // Increased after update
    };

    storage.updateStudentProfile(updated);
    refreshData();

    setTimeout(() => {
      setSaving(false);
      addToast('Profile information successfully saved & synchronized!', 'success');
    }, 300);
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'My Profile' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Professional Student Profile</h1>
          <p className="page-subtitle">
            Manage your personal data, technical competencies, and placement preferences.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="btn btn-primary"
          disabled={saving}
        >
          <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Section 1: Personal & Contact */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">
              <User size={16} color="var(--color-primary)" /> Personal &amp; Contact Details
            </span>
            <span className="badge badge-success">Verified Identity</span>
          </div>
          <div className="card-body">
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.dob}
                  onChange={(e) => handleInputChange('dob', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select
                  className="form-select"
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Primary Mobile <span className="required">*</span></label>
                <input
                  type="tel"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Alternate Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  value={formData.alternatePhone}
                  onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">College Email (Locked)</label>
                <input
                  type="email"
                  className="form-control"
                  disabled
                  value={formData.email}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Residential Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>
              <div className="grid-3">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">PIN Code</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.pinCode}
                    onChange={(e) => handleInputChange('pinCode', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Online Presence & Portfolios */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">
              <Globe size={16} color="var(--color-primary)" /> Professional Profiles &amp; Portfolios
            </span>
          </div>
          <div className="card-body">
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">LinkedIn Profile URL</label>
                <div style={{ position: 'relative' }}>
                  <Share2 size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                  <input
                    type="url"
                    className="form-control"
                    style={{ paddingLeft: 34 }}
                    value={formData.linkedin}
                    onChange={(e) => handleInputChange('linkedin', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">GitHub Repository URL</label>
                <div style={{ position: 'relative' }}>
                  <Code size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                  <input
                    type="url"
                    className="form-control"
                    style={{ paddingLeft: 34 }}
                    value={formData.github}
                    onChange={(e) => handleInputChange('github', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Personal Portfolio / Website</label>
                <div style={{ position: 'relative' }}>
                  <Globe size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                  <input
                    type="url"
                    className="form-control"
                    style={{ paddingLeft: 34 }}
                    value={formData.portfolio}
                    onChange={(e) => handleInputChange('portfolio', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Technical Skills */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">
              <Award size={16} color="var(--color-primary)" /> Technical Competencies &amp; Skills
            </span>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                type="text"
                className="form-control"
                style={{ maxWidth: 320 }}
                placeholder="Add skill (e.g. Docker, TypeScript, Spring Boot)"
                value={formData.newSkill}
                onChange={(e) => handleInputChange('newSkill', e.target.value)}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleAddSkill}
              >
                <Plus size={14} /> Add Skill
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {formData.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="badge badge-primary"
                  style={{
                    padding: '5px 10px',
                    fontSize: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'inherit', display: 'flex', padding: 0 }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: Placement Preferences */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <span className="card-title">
              <Briefcase size={16} color="var(--color-primary)" /> Placement &amp; Career Preferences
            </span>
          </div>
          <div className="card-body">
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Preferred Job Roles</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.preferredRoles}
                  onChange={(e) => handleInputChange('preferredRoles', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Locations</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.preferredLocations}
                  onChange={(e) => handleInputChange('preferredLocations', e.target.value)}
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Work Mode Preference</label>
                <select
                  className="form-select"
                  value={formData.workModePreference}
                  onChange={(e) => handleInputChange('workModePreference', e.target.value)}
                >
                  <option value="Hybrid / Flexible">Hybrid / Flexible</option>
                  <option value="Onsite Only">Onsite Only</option>
                  <option value="Remote Preferred">Remote Preferred</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Relocation Preference</label>
                <select
                  className="form-select"
                  value={formData.relocationPreference}
                  onChange={(e) => handleInputChange('relocationPreference', e.target.value)}
                >
                  <option value="Yes, Open to Relocate Anywhere">Yes, Open to Relocate Anywhere</option>
                  <option value="Only Within State">Only Within State</option>
                  <option value="No Relocation">No Relocation</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Expected Salary Bracket</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.expectedSalary}
                  onChange={(e) => handleInputChange('expectedSalary', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 40 }}>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save & Update Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};
