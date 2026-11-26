import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import {
  Send,
  Users,
  Building,
  Mail,
  Paperclip,
  CheckCircle2,
  Globe,
  Lock,
  Sparkles,
  Layers
} from 'lucide-react';

export const TpoCompose = () => {
  const { storage, refreshData } = useAppData();
  const { currentUser } = useAuth();
  const { addToast } = useToast();

  const [targetAudience, setTargetAudience] = useState('All Final Year Students');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Placement Updates');
  const [priority, setPriority] = useState('High');
  const [messageBody, setMessageBody] = useState('');
  const [attachment, setAttachment] = useState(null);

  const audiences = [
    { label: 'All Final Year Students (Batch 2025)', value: 'All Final Year Students', email: 'batch2025@tint.edu.in', role: 'student' },
    { label: 'Computer Science Department Students (CSE)', value: 'CSE Students', email: 'cse.students@tint.edu.in', role: 'student' },
    { label: 'All Department HODs', value: 'All HODs', email: 'hod.cse@tint.edu.in', role: 'hod' },
    { label: 'Principal & Executive Office', value: 'Principal', email: 'principal@tint.edu.in', role: 'principal' },
    { label: 'Technical Trainers & Instructors', value: 'Trainers', email: 'trainer.python@tint.edu.in', role: 'trainer' },
    { label: 'Corporate Recruiters Pool', value: 'Recruiters', email: 'campus.recruiters@tint.edu.in', role: 'recruiter' }
  ];

  const handleAudienceChange = (e) => {
    const val = e.target.value;
    setTargetAudience(val);
    const match = audiences.find(a => a.value === val);
    if (match) {
      setRecipientEmail(match.email);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!subject || !messageBody) {
      addToast('Please enter both subject and message body', 'error');
      return;
    }

    const match = audiences.find(a => a.value === targetAudience);

    const newMsg = {
      sender: currentUser.name || 'Prof. Anirban Mukherjee',
      senderRole: 'head-tpo',
      senderEmail: currentUser.email || 'tpo.head@tint.edu.in',
      to: recipientEmail || 'batch2025@tint.edu.in',
      recipientRole: match ? match.role : 'student',
      subject,
      body: messageBody,
      category,
      priority,
      hasAttachment: Boolean(attachment),
      attachmentName: attachment ? attachment.name : null
    };

    storage.sendMailboxMessage(newMsg);
    refreshData();

    setSubject('');
    setMessageBody('');
    setAttachment(null);
    addToast(`Broadcast message sent to ${targetAudience} & logged in institutional mailbox!`, 'success');
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'TPO Portal', path: '/tpo/dashboard' }, { label: 'Compose Broadcast' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Central Institutional Broadcast Hub</h1>
          <p className="page-subtitle">
            Compose and dispatch targeted institutional announcements, drive schedules, and urgent alerts.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Main Compose Card */}
        <div className="card" style={{ padding: 24 }}>
          <form onSubmit={handleSend}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Recipient Target Group <span className="required">*</span></label>
                <select
                  className="form-select"
                  value={targetAudience}
                  onChange={handleAudienceChange}
                >
                  {audiences.map((a, idx) => (
                    <option key={idx} value={a.value}>{a.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Delivery Channel / Email</label>
                <input
                  type="text"
                  className="form-control"
                  disabled
                  value={recipientEmail || 'batch2025@tint.edu.in'}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Message Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Placement Updates">Placement Drive Notice</option>
                  <option value="Interview Schedule">Interview Shortlist &amp; Call Letter</option>
                  <option value="Training Updates">Mandatory Training Instruction</option>
                  <option value="Announcements">Institutional Announcement</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority Band</label>
                <select
                  className="form-select"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="High">High (Immediate Red Alert)</option>
                  <option value="Normal">Normal</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject Headline <span className="required">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Mandatory Pre-Placement Talk: Adobe Systems Dec 10"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official Message Body <span className="required">*</span></label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 180 }}
                placeholder="Type the complete institutional communication here..."
                required
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Document Attachment (Optional)</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => setAttachment(e.target.files[0])}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={15} /> Dispatch Broadcast to Mailboxes
              </button>
            </div>
          </form>
        </div>

        {/* Future External Gmail Integration Placeholder Card (Section 15) */}
        <div>
          <div className="card" style={{ padding: 20, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Globe size={18} color="var(--color-primary)" />
              <h4 style={{ fontSize: 13.5, fontWeight: 700, margin: 0 }}>
                External Gmail Sync
              </h4>
            </div>
            <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 14 }}>
              Section 15 Architecture: CampusOS supports dual internal messaging and future OAuth2 Gmail integration.
            </p>

            <div style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-surface-subtle)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              fontSize: 11.5,
              display: 'flex',
              flexDirection: 'column',
              gap: 6
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Connected Account:</span>
                <span className="font-semibold">tpo.tint@gmail.com</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">OAuth Status:</span>
                <span className="badge badge-success">Ready for Build 2</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Sync Mode:</span>
                <span>Hybrid (Internal + External)</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 18 }}>
            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Cross-Portal Delivery Rule</h4>
            <ul style={{ fontSize: 12, color: 'var(--color-text-secondary)', paddingLeft: 16, lineHeight: 1.6 }}>
              <li>TPO → Students: Appears in all student recipient mailboxes.</li>
              <li>TPO → HOD: Appears in HOD Department Inbox.</li>
              <li>TPO → Principal: Appears in Executive Office mailbox.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
