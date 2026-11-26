import { initialData } from '../data/initialData';

const DB_KEY = 'campusos_enterprise_v1';
const CURRENT_USER_KEY = 'campusos_current_user_role';

// Initialize LocalStorage Database if empty
export const initStorage = () => {
  const existing = localStorage.getItem(DB_KEY);
  if (!existing) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialData));
  }
  if (!localStorage.getItem(CURRENT_USER_KEY)) {
    localStorage.setItem(CURRENT_USER_KEY, 'student'); // Default role
  }
};

// Raw DB Getter
export const getDatabase = () => {
  initStorage();
  try {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : initialData;
  } catch (err) {
    console.error('Storage Read Error:', err);
    return initialData;
  }
};

// Save DB & Emit Event
export const saveDatabase = (updatedDb) => {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(updatedDb));
    window.dispatchEvent(new CustomEvent('campusos_data_updated', { detail: updatedDb }));
  } catch (err) {
    console.error('Storage Write Error:', err);
  }
};

// Active Role & User Session
export const getCurrentRole = () => {
  return localStorage.getItem(CURRENT_USER_KEY) || 'student';
};

export const setCurrentRole = (role) => {
  localStorage.setItem(CURRENT_USER_KEY, role);
  window.dispatchEvent(new CustomEvent('campusos_role_changed', { detail: role }));
};

export const getCurrentUser = () => {
  const role = getCurrentRole();
  const db = getDatabase();
  return db.demoUsers[role] || {
    id: `usr_${role}`,
    role,
    name: role.toUpperCase(),
    email: `${role}@tint.edu.in`,
    avatar: role.substring(0, 2).toUpperCase()
  };
};

// Student Profile Services
export const getStudentProfile = (studentId = 'STU-2021-001') => {
  const db = getDatabase();
  return db.students.find(s => s.id === studentId) || db.students[0];
};

export const updateStudentProfile = (updatedProfile) => {
  const db = getDatabase();
  const index = db.students.findIndex(s => s.id === updatedProfile.id);
  if (index !== -1) {
    db.students[index] = { ...db.students[index], ...updatedProfile };
    // also update demo user if matching
    if (db.demoUsers['student']) {
      db.demoUsers['student'] = { ...db.demoUsers['student'], ...updatedProfile };
    }
    saveDatabase(db);
    return db.students[index];
  }
  return null;
};

// Opportunities Services
export const getOpportunities = () => {
  const db = getDatabase();
  return db.opportunities || [];
};

export const getOpportunityById = (id) => {
  const db = getDatabase();
  return db.opportunities.find(o => o.id === id);
};

export const createOpportunity = (newOpp) => {
  const db = getDatabase();
  const opp = {
    ...newOpp,
    id: `OPP-2025-${String(db.opportunities.length + 1).padStart(3, '0')}`,
    publishedAt: new Date().toISOString().split('T')[0],
    applicantsCount: 0,
    status: newOpp.status || 'Published'
  };
  db.opportunities.unshift(opp);
  saveDatabase(db);
  return opp;
};

export const updateOpportunity = (oppId, updates) => {
  const db = getDatabase();
  const idx = db.opportunities.findIndex(o => o.id === oppId);
  if (idx !== -1) {
    db.opportunities[idx] = { ...db.opportunities[idx], ...updates };
    saveDatabase(db);
    return db.opportunities[idx];
  }
  return null;
};

// Opportunity Corridor / Recruiter Submissions
export const getCorridorSubmissions = () => {
  const db = getDatabase();
  return db.corridorSubmissions || [];
};

export const submitCorridorOpportunity = (submission) => {
  const db = getDatabase();
  const newSubmission = {
    ...submission,
    id: `COR-${String(db.corridorSubmissions.length + 1).padStart(3, '0')}`,
    submissionDate: new Date().toISOString().split('T')[0],
    status: 'Pending Review',
    tpoRemarks: 'Received submission. Under initial review by TPO cell.'
  };
  db.corridorSubmissions.unshift(newSubmission);
  saveDatabase(db);
  return newSubmission;
};

export const approveCorridorOpportunity = (submissionId, tpoRemarks = 'Approved by TPO') => {
  const db = getDatabase();
  const idx = db.corridorSubmissions.findIndex(c => c.id === submissionId);
  if (idx !== -1) {
    db.corridorSubmissions[idx].status = 'Approved';
    db.corridorSubmissions[idx].tpoRemarks = tpoRemarks;
    
    // Automatically convert to published opportunity for students!
    const sub = db.corridorSubmissions[idx];
    const newOpp = {
      id: `OPP-2025-${String(db.opportunities.length + 1).padStart(3, '0')}`,
      companyId: `comp-corr-${sub.id}`,
      companyName: sub.companyName,
      jobRole: sub.role,
      jobDescription: sub.jobDescription || `Exciting campus opportunity with ${sub.companyName} for graduating batch 2025.`,
      ctc: sub.ctc,
      ctcNumber: parseFloat(sub.ctc) || 8.0,
      stipend: sub.stipend || 'Competitive',
      jobLocation: sub.location || 'Pan India',
      workMode: sub.workMode || 'Hybrid',
      jobType: 'Full-Time',
      applicationDeadline: sub.deadline || '2025-02-28',
      vacancies: sub.vacancies || 5,
      eligibleDepartments: sub.eligibleBranches || ['CSE', 'IT', 'ECE'],
      eligibleCourses: ['B.Tech'],
      requiredCgpa: sub.minCgpa || 7.0,
      tenthPercentCriteria: 60.0,
      twelfthPercentCriteria: 60.0,
      backlogCriteria: sub.maxBacklogs === 0 ? 'No Active Backlogs' : `Max ${sub.maxBacklogs} Backlog(s)`,
      passingYear: 2025,
      requiredSkills: sub.skills || ['Problem Solving', 'Data Structures', 'Core CS'],
      experience: 'Fresh Graduate',
      selectionProcess: ['Technical Assessment', 'Technical Interview', 'HR Interview'],
      status: 'Published',
      applicantsCount: 0,
      publishedAt: new Date().toISOString().split('T')[0]
    };
    db.opportunities.unshift(newOpp);
    saveDatabase(db);
    return { submission: db.corridorSubmissions[idx], opportunity: newOpp };
  }
  return null;
};

export const rejectCorridorOpportunity = (submissionId, tpoRemarks) => {
  const db = getDatabase();
  const idx = db.corridorSubmissions.findIndex(c => c.id === submissionId);
  if (idx !== -1) {
    db.corridorSubmissions[idx].status = 'Rejected';
    db.corridorSubmissions[idx].tpoRemarks = tpoRemarks || 'Criteria does not match institutional placement guidelines.';
    saveDatabase(db);
    return db.corridorSubmissions[idx];
  }
  return null;
};

// Student Applications
export const getApplications = (studentId = null) => {
  const db = getDatabase();
  if (studentId) {
    return db.applications.filter(a => a.studentId === studentId);
  }
  return db.applications || [];
};

export const applyForOpportunity = (student, opportunity) => {
  const db = getDatabase();
  // Check duplicate
  const exists = db.applications.find(a => a.studentId === student.id && a.opportunityId === opportunity.id);
  if (exists) {
    return { success: false, message: 'You have already applied for this opportunity.' };
  }

  const newApp = {
    id: `APP-${Date.now().toString().slice(-4)}`,
    studentId: student.id,
    studentName: student.name,
    studentRoll: student.rollNo,
    studentCgpa: student.cgpa,
    studentDept: student.department,
    opportunityId: opportunity.id,
    companyName: opportunity.companyName,
    jobRole: opportunity.jobRole,
    appliedDate: new Date().toISOString().split('T')[0],
    status: 'Applied',
    currentRound: 'Resume Shortlisted',
    nextInterview: 'Awaiting Assessment Schedule',
    tpoRemarks: 'Application submitted via CampusOS. Awaiting online test schedule.',
    history: [
      { round: 'Applied', date: new Date().toISOString().split('T')[0], status: 'Completed', note: 'Application submitted successfully' },
      { round: 'Resume Shortlisted', date: new Date().toISOString().split('T')[0], status: 'Current', note: 'Under TPO verification' }
    ]
  };

  db.applications.unshift(newApp);

  // increment applicant count on opportunity
  const oppIdx = db.opportunities.findIndex(o => o.id === opportunity.id);
  if (oppIdx !== -1) {
    db.opportunities[oppIdx].applicantsCount = (db.opportunities[oppIdx].applicantsCount || 0) + 1;
  }

  saveDatabase(db);
  return { success: true, application: newApp };
};

export const updateApplicationStatus = (appId, status, currentRound, tpoRemarks, nextInterview) => {
  const db = getDatabase();
  const idx = db.applications.findIndex(a => a.id === appId);
  if (idx !== -1) {
    db.applications[idx].status = status;
    if (currentRound) db.applications[idx].currentRound = currentRound;
    if (tpoRemarks) db.applications[idx].tpoRemarks = tpoRemarks;
    if (nextInterview) db.applications[idx].nextInterview = nextInterview;
    db.applications[idx].history.push({
      round: currentRound || status,
      date: new Date().toISOString().split('T')[0],
      status: status === 'Rejected' ? 'Rejected' : 'Completed',
      note: tpoRemarks || `Status updated to ${status}`
    });
    saveDatabase(db);
    return db.applications[idx];
  }
  return null;
};

// Mailbox System (cross-portal message delivery)
export const getMailboxMessages = (recipientRole = null, userEmail = null) => {
  const db = getDatabase();
  let msgs = db.mailbox || [];
  if (userEmail) {
    return msgs.filter(m => m.to.toLowerCase() === userEmail.toLowerCase() || m.senderEmail.toLowerCase() === userEmail.toLowerCase());
  }
  if (recipientRole) {
    return msgs.filter(m => m.recipientRole === recipientRole || m.senderRole === recipientRole);
  }
  return msgs;
};

export const sendMailboxMessage = (messageData) => {
  const db = getDatabase();
  const newMsg = {
    ...messageData,
    id: `MSG-${Date.now().toString().slice(-4)}`,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    unread: true,
    starred: false
  };
  db.mailbox.unshift(newMsg);
  saveDatabase(db);
  return newMsg;
};

export const toggleStarMail = (msgId) => {
  const db = getDatabase();
  const idx = db.mailbox.findIndex(m => m.id === msgId);
  if (idx !== -1) {
    db.mailbox[idx].starred = !db.mailbox[idx].starred;
    saveDatabase(db);
    return db.mailbox[idx];
  }
  return null;
};

export const markMailAsRead = (msgId) => {
  const db = getDatabase();
  const idx = db.mailbox.findIndex(m => m.id === msgId);
  if (idx !== -1 && db.mailbox[idx].unread) {
    db.mailbox[idx].unread = false;
    saveDatabase(db);
  }
};

// Training & Attendance Services
export const getTrainingPrograms = () => {
  const db = getDatabase();
  return db.trainingPrograms || [];
};

export const getStudentAttendance = (studentId = 'STU-2021-001') => {
  const db = getDatabase();
  return db.studentAttendance || { overallPercentage: 85, sessions: [] };
};

export const markAttendanceSession = (studentId, programName, trainerName, status, remarks) => {
  const db = getDatabase();
  const newSession = {
    id: `ATT-${Date.now().toString().slice(-4)}`,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    program: programName,
    trainer: trainerName,
    status,
    remarks: remarks || `Marked ${status}`
  };

  if (!db.studentAttendance.sessions) {
    db.studentAttendance.sessions = [];
  }
  db.studentAttendance.sessions.unshift(newSession);
  db.studentAttendance.totalClasses = (db.studentAttendance.totalClasses || 0) + 1;
  if (status === 'Present') db.studentAttendance.present = (db.studentAttendance.present || 0) + 1;
  if (status === 'Absent') db.studentAttendance.absent = (db.studentAttendance.absent || 0) + 1;
  if (status === 'Late') db.studentAttendance.late = (db.studentAttendance.late || 0) + 1;

  // recompute %
  const total = db.studentAttendance.totalClasses;
  const attended = (db.studentAttendance.present || 0) + (db.studentAttendance.late || 0) * 0.5;
  db.studentAttendance.overallPercentage = Number(((attended / total) * 100).toFixed(1));

  saveDatabase(db);
  return db.studentAttendance;
};

// Resumes & Documents
export const getStudentResumes = () => {
  const db = getDatabase();
  return db.resumes || [];
};

export const addStudentResume = (resumeData) => {
  const db = getDatabase();
  const newResume = {
    ...resumeData,
    id: `RES-${Date.now().toString().slice(-4)}`,
    uploadDate: new Date().toISOString().split('T')[0],
    size: '254 KB',
    status: 'Verified by TPO',
    isPrimary: db.resumes.length === 0
  };
  db.resumes.unshift(newResume);
  saveDatabase(db);
  return newResume;
};

export const setPrimaryResume = (resumeId) => {
  const db = getDatabase();
  db.resumes.forEach(r => {
    r.isPrimary = r.id === resumeId;
  });
  saveDatabase(db);
  return db.resumes;
};

export const getStudentDocuments = () => {
  const db = getDatabase();
  return db.documents || [];
};

export const addStudentDocument = (docData) => {
  const db = getDatabase();
  const newDoc = {
    ...docData,
    id: `DOC-${Date.now().toString().slice(-4)}`,
    uploadedDate: new Date().toISOString().split('T')[0],
    verificationStatus: 'Pending Verification'
  };
  db.documents.unshift(newDoc);
  saveDatabase(db);
  return newDoc;
};

// Eligibility Engine (Deterministic Rule-Based Criteria Checker)
export const evaluateEligibility = (student, opportunity) => {
  if (!student || !opportunity) return { isEligible: false, checks: [] };

  const checks = [
    {
      criterion: 'Graduation CGPA',
      required: `>= ${opportunity.requiredCgpa} CGPA`,
      studentValue: `${student.cgpa} CGPA`,
      passed: student.cgpa >= opportunity.requiredCgpa
    },
    {
      criterion: 'Class 10th Percentage',
      required: `>= ${opportunity.tenthPercentCriteria}%`,
      studentValue: `${student.tenthPercent || 91.4}%`,
      passed: (student.tenthPercent || 91.4) >= opportunity.tenthPercentCriteria
    },
    {
      criterion: 'Class 12th Percentage',
      required: `>= ${opportunity.twelfthPercentCriteria}%`,
      studentValue: `${student.twelfthPercent || 88.6}%`,
      passed: (student.twelfthPercent || 88.6) >= opportunity.twelfthPercentCriteria
    },
    {
      criterion: 'Active Backlogs',
      required: opportunity.backlogCriteria,
      studentValue: `${student.activeBacklogs || 0} active`,
      passed: (student.activeBacklogs || 0) === 0
    },
    {
      criterion: 'Eligible Departments',
      required: opportunity.eligibleDepartments.join(', '),
      studentValue: student.department || 'CSE',
      passed: opportunity.eligibleDepartments.includes(student.department || 'CSE') || opportunity.eligibleDepartments.includes('All')
    },
    {
      criterion: 'Passing Year',
      required: `${opportunity.passingYear}`,
      studentValue: `${student.passingYear || 2025}`,
      passed: (student.passingYear || 2025) === opportunity.passingYear
    }
  ];

  const isEligible = checks.every(c => c.passed);
  const failedReasons = checks.filter(c => !c.passed).map(c => `${c.criterion}: requires ${c.required} (you have ${c.studentValue})`);

  return {
    isEligible,
    checks,
    failedReasons,
    statusText: isEligible ? 'Eligible' : 'Not Eligible'
  };
};
