import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import {
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Mail,
  User,
  Phone,
  Lock,
  BookOpen,
  Calendar,
  ShieldCheck
} from 'lucide-react';

export const StudentSignupPage = () => {
  const { login } = useAuth();
  const { storage, refreshData } = useAppData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(['4', '8', '2', '9']);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    fullName: '',
    collegeEmail: '',
    personalEmail: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',

    // Step 2: Academic Details
    college: 'Techno International New Town (TINT)',
    department: 'CSE',
    course: 'B.Tech',
    regNumber: '',
    rollNumber: '',
    admissionYear: '2021',
    currentSemester: '7',
    expectedPassingYear: '2025'
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.collegeEmail || !formData.password) {
      addToast('Please fill all required personal details', 'error');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }
    setStep(2);
  };

  const handleStep2Submit = (e) => {
    e.preventDefault();
    if (!formData.rollNumber || !formData.regNumber) {
      addToast('Please provide your university roll and registration numbers', 'error');
      return;
    }
    setStep(3); // Proceed to OTP verification
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    // Create new student in mock database
    const db = storage.getDatabase();
    const newStudent = {
      id: `STU-NEW-${Date.now().toString().slice(-4)}`,
      name: formData.fullName || 'New Registered Student',
      email: formData.collegeEmail || 'student@tint.edu.in',
      rollNo: formData.rollNumber || '10200121999',
      regNo: formData.regNumber || '211020100999',
      department: formData.department,
      course: formData.course,
      currentSemester: parseInt(formData.currentSemester) || 7,
      passingYear: parseInt(formData.expectedPassingYear) || 2025,
      cgpa: 8.0,
      activeBacklogs: 0,
      historicalBacklogs: 0,
      tenthPercent: 85.0,
      twelfthPercent: 82.0,
      skills: ['Core Java', 'Data Structures', 'SQL Basics'],
      verificationStatus: 'Pending Verification',
      placementStatus: 'Under Review',
      placedCompany: null,
      profileCompletion: 45, // Incomplete profile state
      avatar: formData.fullName ? formData.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'ST'
    };

    db.students.unshift(newStudent);
    // update demo user
    db.demoUsers['student'] = {
      ...db.demoUsers['student'],
      ...newStudent,
      role: 'student'
    };

    storage.saveDatabase(db);
    refreshData();

    setStep(4); // Success screen
  };

  const handleFinish = () => {
    login('student');
    addToast('Account created! Welcome to CampusOS. Please complete your profile.', 'success');
    navigate('/student/profile');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 20px'
    }}>
      <div style={{ width: '100%', maxWidth: 560 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="brand-logo-icon" style={{ width: 44, height: 44, margin: '0 auto 12px auto' }}>
            <GraduationCap size={24} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-dark-blue)' }}>
            Student Self-Registration Wizard
          </h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Techno International New Town (TINT) Placement Cell
          </p>
        </div>

        {/* Stepper Progress */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            fontWeight: 600,
            color: step >= 1 ? 'var(--color-primary)' : 'var(--color-text-muted)'
          }}>
            <span style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              backgroundColor: step >= 1 ? 'var(--color-primary)' : 'var(--color-border)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11
            }}>1</span>
            Personal
          </div>
          <div style={{ width: 30, height: 1, backgroundColor: step >= 2 ? 'var(--color-primary)' : 'var(--color-border)' }} />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            fontWeight: 600,
            color: step >= 2 ? 'var(--color-primary)' : 'var(--color-text-muted)'
          }}>
            <span style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              backgroundColor: step >= 2 ? 'var(--color-primary)' : 'var(--color-border)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11
            }}>2</span>
            Academics
          </div>
          <div style={{ width: 30, height: 1, backgroundColor: step >= 3 ? 'var(--color-primary)' : 'var(--color-border)' }} />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            fontWeight: 600,
            color: step >= 3 ? 'var(--color-primary)' : 'var(--color-text-muted)'
          }}>
            <span style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              backgroundColor: step >= 3 ? 'var(--color-primary)' : 'var(--color-border)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11
            }}>3</span>
            Verification
          </div>
        </div>

        {/* Card Body */}
        <div className="card" style={{ padding: 28, boxShadow: 'var(--shadow-dropdown)' }}>
          {step === 1 && (
            <form onSubmit={handleStep1Submit}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Step 1: Personal Details</h3>

              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Rahul Sharma"
                  required
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">College Email (.edu / .in) <span className="required">*</span></label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="roll@tint.edu.in"
                    required
                    value={formData.collegeEmail}
                    onChange={(e) => handleChange('collegeEmail', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Personal Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="personal@gmail.com"
                    value={formData.personalEmail}
                    onChange={(e) => handleChange('personalEmail', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mobile Number <span className="required">*</span></label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+91 98300 00000"
                  required
                  value={formData.mobileNumber}
                  onChange={(e) => handleChange('mobileNumber', e.target.value)}
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Create Password <span className="required">*</span></label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Min 8 characters"
                    required
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password <span className="required">*</span></label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Re-enter password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
                <button type="submit" className="btn btn-primary">
                  Next: Academic Details <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2Submit}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Step 2: Academic Credentials</h3>

              <div className="form-group">
                <label className="form-label">College / Institution</label>
                <input
                  type="text"
                  className="form-control"
                  disabled
                  value={formData.college}
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Department <span className="required">*</span></label>
                  <select
                    className="form-select"
                    value={formData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                  >
                    <option value="CSE">Computer Science & Engineering (CSE)</option>
                    <option value="IT">Information Technology (IT)</option>
                    <option value="ECE">Electronics & Communication (ECE)</option>
                    <option value="EE">Electrical Engineering (EE)</option>
                    <option value="ME">Mechanical Engineering (ME)</option>
                    <option value="Civil">Civil Engineering</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Course Degree</label>
                  <select
                    className="form-select"
                    value={formData.course}
                    onChange={(e) => handleChange('course', e.target.value)}
                  >
                    <option value="B.Tech">B.Tech (Bachelor of Technology)</option>
                    <option value="M.Tech">M.Tech (Master of Technology)</option>
                    <option value="MCA">Master of Computer Applications</option>
                  </select>
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">University Roll Number <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 10200121045"
                    required
                    value={formData.rollNumber}
                    onChange={(e) => handleChange('rollNumber', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Registration Number <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 211020100458"
                    required
                    value={formData.regNumber}
                    onChange={(e) => handleChange('regNumber', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid-3">
                <div className="form-group">
                  <label className="form-label">Admission Year</label>
                  <select
                    className="form-select"
                    value={formData.admissionYear}
                    onChange={(e) => handleChange('admissionYear', e.target.value)}
                  >
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Semester</label>
                  <select
                    className="form-select"
                    value={formData.currentSemester}
                    onChange={(e) => handleChange('currentSemester', e.target.value)}
                  >
                    <option value="7">Semester 7</option>
                    <option value="8">Semester 8</option>
                    <option value="6">Semester 6</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Passing Year</label>
                  <select
                    className="form-select"
                    value={formData.expectedPassingYear}
                    onChange={(e) => handleChange('expectedPassingYear', e.target.value)}
                  >
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button type="submit" className="btn btn-primary">
                  Proceed to Verification <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleVerifyOtp} style={{ textAlign: 'center' }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12
              }}>
                <Mail size={22} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Verify College Email</h3>
              <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginBottom: 20 }}>
                A 4-digit verification code was sent to <br />
                <strong>{formData.collegeEmail || 'your email'}</strong>
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 20 }}>
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    className="form-control"
                    style={{ width: 44, height: 48, textAlign: 'center', fontSize: 18, fontWeight: 700 }}
                    value={digit}
                    onChange={(e) => {
                      const next = [...otp];
                      next[idx] = e.target.value;
                      setOtp(next);
                    }}
                  />
                ))}
              </div>

              <p style={{ fontSize: 11.5, color: 'var(--color-text-muted)', marginBottom: 20 }}>
                Didn't receive the email? <span style={{ color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 600 }}>Resend OTP</span>
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button type="submit" className="btn btn-primary">
                  Verify &amp; Create Account <CheckCircle2 size={14} />
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div style={{ textAlign: 'center', padding: '10px 0' }}>
              <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                backgroundColor: 'var(--color-success-light)',
                color: 'var(--color-success)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-dark-blue)', marginBottom: 8 }}>
                Registration Successful!
              </h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 20 }}>
                Your student profile has been registered on CampusOS. <br />
                <strong>Important:</strong> In accordance with TPO guidelines, new accounts have a <em>Pending Verification</em> status.
                Please complete your profile and upload marksheets to qualify for placement drives.
              </p>

              <button
                type="button"
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={handleFinish}
              >
                Go to Profile Completion <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 18, fontSize: 12.5 }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Sign In</Link>
        </div>
      </div>
    </div>
  );
};
