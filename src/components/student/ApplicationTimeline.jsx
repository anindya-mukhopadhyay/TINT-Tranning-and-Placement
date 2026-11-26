import React from 'react';
import { Check, Clock, X, AlertCircle } from 'lucide-react';

export const ApplicationTimeline = ({ history = [], currentStatus = 'Applied' }) => {
  const defaultStages = [
    { name: 'Applied', key: 'applied' },
    { name: 'Resume Shortlisted', key: 'shortlisted' },
    { name: 'Assessment', key: 'assessment' },
    { name: 'Technical Interview', key: 'technical' },
    { name: 'HR Interview', key: 'hr' },
    { name: 'Selected', key: 'selected' }
  ];

  const getStageStatus = (stageName, index) => {
    // Check if recorded in history
    const match = history.find(h => h.round.toLowerCase().includes(stageName.toLowerCase()));
    if (match) {
      if (match.status === 'Completed') return 'completed';
      if (match.status === 'Rejected') return 'rejected';
      return 'current';
    }

    if (currentStatus === 'Rejected') {
      return index === 0 ? 'completed' : 'pending';
    }

    // fallback simulation
    if (currentStatus === 'Selected') return 'completed';
    return index === 0 ? 'completed' : 'pending';
  };

  return (
    <div style={{ padding: '16px 0' }}>
      <div className="timeline-container">
        <div className="timeline-track" />
        {defaultStages.map((stage, idx) => {
          const status = getStageStatus(stage.name, idx);
          const historyEntry = history.find(h => h.round.toLowerCase().includes(stage.name.toLowerCase()));

          return (
            <div key={idx} className={`timeline-step ${status}`}>
              <div className="timeline-node">
                {status === 'completed' && <Check size={14} />}
                {status === 'current' && <Clock size={14} />}
                {status === 'rejected' && <X size={14} />}
                {status === 'pending' && (idx + 1)}
              </div>
              <div className="timeline-title">{stage.name}</div>
              <div className="timeline-date">
                {historyEntry ? historyEntry.date : (status === 'current' ? 'In Progress' : 'Pending')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
