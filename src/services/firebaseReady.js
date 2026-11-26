/**
 * CampusOS — Firebase Ready Service Abstraction Layer
 * 
 * In BUILD 1, this layer wraps localStorage mock methods into future-compatible
 * Promise-based async API signatures designed for Cloud Firestore, Firebase Auth,
 * and Firebase Storage.
 * 
 * Firestore Collections Architecture:
 * - colleges/{collegeId}
 * - users/{userId}
 * - students/{studentId}/academics
 * - students/{studentId}/resumes
 * - students/{studentId}/documents
 * - companies/{companyId}
 * - opportunities/{opportunityId}
 * - applications/{applicationId}
 * - corridorSubmissions/{submissionId}
 * - mailboxes/{messageId}
 * - trainingPrograms/{programId}
 * - attendanceLogs/{logId}
 * - auditLogs/{logId}
 */

import * as storage from './storageService';
import { app, auth, db, storage as firestorage, analytics, firebaseConfig } from '../config/firebase';

export { app, auth, db, firestorage, analytics, firebaseConfig };

export const firebaseAuthService = {
  signInWithEmail: async (email, password) => {
    // Simulated async network delay
    await new Promise(r => setTimeout(r, 200));
    const role = storage.getCurrentRole();
    const user = storage.getCurrentUser();
    return { user, role };
  },

  signUpStudent: async (studentData) => {
    await new Promise(r => setTimeout(r, 200));
    return { success: true, studentId: `STU-NEW-${Date.now().toString().slice(-4)}` };
  },

  signOut: async () => {
    await new Promise(r => setTimeout(r, 100));
    return { success: true };
  },

  getCurrentUser: () => {
    return storage.getCurrentUser();
  }
};

export const firestoreStudentService = {
  getProfile: async (studentId) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getStudentProfile(studentId);
  },

  updateProfile: async (updates) => {
    await new Promise(r => setTimeout(r, 150));
    return storage.updateStudentProfile(updates);
  },

  getResumes: async (studentId) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getStudentResumes();
  },

  uploadResumeMeta: async (resumeMeta) => {
    await new Promise(r => setTimeout(r, 200));
    return storage.addStudentResume(resumeMeta);
  },

  getDocuments: async (studentId) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getStudentDocuments();
  }
};

export const firestoreOpportunityService = {
  getPublishedOpportunities: async () => {
    await new Promise(r => setTimeout(r, 120));
    return storage.getOpportunities();
  },

  getOpportunity: async (id) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getOpportunityById(id);
  },

  createOpportunity: async (oppData) => {
    await new Promise(r => setTimeout(r, 200));
    return storage.createOpportunity(oppData);
  },

  submitRecruiterCorridor: async (submissionData) => {
    await new Promise(r => setTimeout(r, 200));
    return storage.submitCorridorOpportunity(submissionData);
  },

  approveRecruiterSubmission: async (submissionId, remarks) => {
    await new Promise(r => setTimeout(r, 200));
    return storage.approveCorridorOpportunity(submissionId, remarks);
  }
};

export const firestoreApplicationService = {
  apply: async (student, opportunity) => {
    await new Promise(r => setTimeout(r, 200));
    return storage.applyForOpportunity(student, opportunity);
  },

  getApplications: async (filter = null) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getApplications(filter);
  },

  updateStatus: async (appId, status, currentRound, remarks, nextInterview) => {
    await new Promise(r => setTimeout(r, 150));
    return storage.updateApplicationStatus(appId, status, currentRound, remarks, nextInterview);
  }
};

export const firestoreMailService = {
  getMessages: async (role, email) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getMailboxMessages(role, email);
  },

  sendMessage: async (msgData) => {
    await new Promise(r => setTimeout(r, 150));
    return storage.sendMailboxMessage(msgData);
  }
};

export const firestoreTrainingService = {
  getPrograms: async () => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getTrainingPrograms();
  },

  getAttendance: async (studentId) => {
    await new Promise(r => setTimeout(r, 100));
    return storage.getStudentAttendance(studentId);
  },

  markAttendance: async (studentId, program, trainer, status, remarks) => {
    await new Promise(r => setTimeout(r, 150));
    return storage.markAttendanceSession(studentId, program, trainer, status, remarks);
  }
};
