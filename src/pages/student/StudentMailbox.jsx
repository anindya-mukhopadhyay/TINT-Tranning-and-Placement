import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import {
  Mail,
  Inbox,
  Send,
  Star,
  Archive,
  Trash2,
  FileText,
  Paperclip,
  Reply,
  Forward,
  Plus,
  Search,
  CheckCircle2,
  Bell,
  Award
} from 'lucide-react';

export const StudentMailbox = () => {
  const { mailbox, storage, refreshData } = useAppData();
  const { currentUser, currentRole } = useAuth();
  const { addToast } = useToast();

  const [currentFolder, setCurrentFolder] = useState('inbox');
  const [selectedMailId, setSelectedMailId] = useState(mailbox[0]?.id || null);
  const [composeOpen, setComposeOpen] = useState(false);

  // Compose form state
  const [toEmail, setToEmail] = useState('tpo.head@tint.edu.in');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Placement Updates');

  const filteredMails = mailbox.filter(m => {
    if (currentFolder === 'starred') return m.starred;
    if (currentFolder === 'placement') return m.category === 'Placement Updates';
    if (currentFolder === 'training') return m.category === 'Training Updates';
    if (currentFolder === 'announcements') return m.category === 'Announcements';
    if (currentFolder === 'sent') return m.senderEmail === currentUser.email;
    return true; // Inbox
  });

  const selectedMail = mailbox.find(m => m.id === selectedMailId) || filteredMails[0];

  const handleSelectMail = (mail) => {
    setSelectedMailId(mail.id);
    if (mail.unread) {
      storage.markMailAsRead(mail.id);
      refreshData();
    }
  };

  const handleToggleStar = (mailId, e) => {
    e.stopPropagation();
    storage.toggleStarMail(mailId);
    refreshData();
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    if (!subject || !body) {
      addToast('Please provide a subject and message body', 'error');
      return;
    }

    const newMsg = {
      sender: currentUser.name || 'Rahul Sharma',
      senderRole: 'student',
      senderEmail: currentUser.email || 'rahul.sharma@tint.edu.in',
      to: toEmail,
      recipientRole: toEmail.includes('tpo') ? 'head-tpo' : (toEmail.includes('hod') ? 'hod' : 'faculty'),
      subject,
      body,
      category,
      priority: 'Normal',
      hasAttachment: false
    };

    storage.sendMailboxMessage(newMsg);
    refreshData();
    setComposeOpen(false);
    setSubject('');
    setBody('');
    addToast('Internal message delivered successfully to recipient mailbox!', 'success');
  };

  const handleReply = () => {
    if (selectedMail) {
      setToEmail(selectedMail.senderEmail);
      setSubject(`Re: ${selectedMail.subject}`);
      setComposeOpen(true);
    }
  };

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Institutional Mailbox' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Institutional Communications Mailbox</h1>
          <p className="page-subtitle">
            Centralized internal correspondence between TPO officers, HODs, trainers, and college administration.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setComposeOpen(true)}>
          <Plus size={14} /> Compose Message
        </button>
      </div>

      <div className="mailbox-wrapper">
        {/* Mailbox Folders Navigation */}
        <div className="mailbox-nav">
          <button
            className={`mailbox-folder-btn ${currentFolder === 'inbox' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('inbox')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Inbox size={15} /> Inbox
            </span>
            <span className="badge badge-primary" style={{ fontSize: 10 }}>
              {mailbox.filter(m => m.unread).length || ''}
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'starred' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('starred')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Star size={15} /> Starred
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'placement' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('placement')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bell size={15} /> Placement Updates
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'training' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('training')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={15} /> Training Updates
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'announcements' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('announcements')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={15} /> Announcements
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'sent' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('sent')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Send size={15} /> Sent Mail
            </span>
          </button>

          <button
            className={`mailbox-folder-btn ${currentFolder === 'trash' ? 'active' : ''}`}
            onClick={() => setCurrentFolder('trash')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trash2 size={15} /> Trash
            </span>
          </button>
        </div>

        {/* Message Items List */}
        <div className="mailbox-list">
          {filteredMails.length === 0 ? (
            <div style={{ padding: '36px 14px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No messages in this folder.
            </div>
          ) : (
            filteredMails.map((mail) => (
              <div
                key={mail.id}
                className={`mail-item ${selectedMailId === mail.id ? 'selected' : ''} ${mail.unread ? 'unread' : ''}`}
                onClick={() => handleSelectMail(mail)}
              >
                <div className="mail-item-top">
                  <span className="mail-sender">{mail.sender}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span
                      onClick={(e) => handleToggleStar(mail.id, e)}
                      style={{ cursor: 'pointer', color: mail.starred ? 'var(--color-warning)' : 'var(--color-text-muted)' }}
                    >
                      <Star size={13} fill={mail.starred ? 'currentColor' : 'none'} />
                    </span>
                    <span className="mail-time">{mail.date}</span>
                  </div>
                </div>

                <div className="mail-subject">{mail.subject}</div>
                <div className="mail-snippet">{mail.body}</div>

                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  <span className="badge badge-neutral" style={{ fontSize: 9.5 }}>{mail.category}</span>
                  {mail.hasAttachment && (
                    <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Paperclip size={10} /> 1 file
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Message Reading Pane */}
        <div className="mailbox-detail">
          {selectedMail ? (
            <>
              <div className="mail-detail-header">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: 'var(--color-dark-blue)' }}>
                    {selectedMail.subject}
                  </h2>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm" onClick={handleReply}>
                      <Reply size={13} /> Reply
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => addToast('Message archived', 'info')}>
                      <Archive size={13} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="user-avatar" style={{ width: 34, height: 34, fontSize: 12 }}>
                      {selectedMail.sender.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{selectedMail.sender} ({selectedMail.senderRole})</div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                        From: {selectedMail.senderEmail} • To: {selectedMail.to}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                    <div>{selectedMail.date} at {selectedMail.time || '10:00 AM'}</div>
                    <span className="badge badge-primary" style={{ marginTop: 2 }}>{selectedMail.priority || 'Normal'} Priority</span>
                  </div>
                </div>
              </div>

              <div className="mail-detail-body">
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                  {selectedMail.body}
                </div>

                {selectedMail.hasAttachment && (
                  <div style={{
                    marginTop: 24,
                    padding: '12px 16px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-surface-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Paperclip size={16} color="var(--color-primary)" />
                      <div>
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{selectedMail.attachmentName || 'Attachment_Document.pdf'}</div>
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>PDF Document • 420 KB</div>
                      </div>
                    </div>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => alert(`Downloading attachment: ${selectedMail.attachmentName}`)}
                    >
                      Download
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-muted)' }}>
              Select a message to view content.
            </div>
          )}
        </div>
      </div>

      {/* Compose Message Modal */}
      {composeOpen && (
        <div className="modal-overlay" onClick={() => setComposeOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="modal-header">
              <h3 className="card-title">Compose Institutional Message</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setComposeOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSendMail}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Send To Recipient <span className="required">*</span></label>
                  <select
                    className="form-select"
                    value={toEmail}
                    onChange={(e) => setToEmail(e.target.value)}
                  >
                    <option value="tpo.head@tint.edu.in">Head TPO — Prof. Anirban Mukherjee</option>
                    <option value="hod.cse@tint.edu.in">HOD Computer Science — Dr. Sunipa Sen</option>
                    <option value="trainer.python@tint.edu.in">Technical Trainer — Vikramaditya Roy</option>
                    <option value="principal@tint.edu.in">Principal — Dr. Debabrata Roy</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Placement Updates">Placement Query</option>
                    <option value="Training Updates">Training Attendance Grievance</option>
                    <option value="Announcements">General Institutional Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Subject <span className="required">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Brief subject of inquiry"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message Body <span className="required">*</span></label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: 120 }}
                    placeholder="Write your message here..."
                    required
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setComposeOpen(false)}>
                  Discard
                </button>
                <button type="submit" className="btn btn-primary">
                  <Send size={13} /> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
