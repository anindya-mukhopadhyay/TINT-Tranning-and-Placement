import React from 'react';

export const StatusBadge = ({ status }) => {
  if (!status) return null;

  const normalized = status.toLowerCase();

  let badgeClass = 'badge-neutral';

  if (
    normalized.includes('eligible') ||
    normalized.includes('selected') ||
    normalized.includes('approved') ||
    normalized.includes('verified') ||
    normalized.includes('published') ||
    normalized.includes('present') ||
    normalized.includes('active')
  ) {
    badgeClass = 'badge-success';
  } else if (
    normalized.includes('shortlisted') ||
    normalized.includes('interview') ||
    normalized.includes('discussion') ||
    normalized.includes('in progress') ||
    normalized.includes('pending')
  ) {
    badgeClass = 'badge-primary';
  } else if (
    normalized.includes('warning') ||
    normalized.includes('late') ||
    normalized.includes('review') ||
    normalized.includes('draft')
  ) {
    badgeClass = 'badge-warning';
  } else if (
    normalized.includes('not eligible') ||
    normalized.includes('rejected') ||
    normalized.includes('absent') ||
    normalized.includes('cancelled') ||
    normalized.includes('closed')
  ) {
    badgeClass = 'badge-danger';
  } else if (normalized.includes('applied') || normalized.includes('scheduled')) {
    badgeClass = 'badge-info';
  }

  return (
    <span className={`badge ${badgeClass}`}>
      <span style={{
        width: 5,
        height: 5,
        borderRadius: '50%',
        backgroundColor: 'currentColor',
        display: 'inline-block'
      }} />
      {status}
    </span>
  );
};
