import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { evaluateEligibility } from '../../services/storageService';

export const EligibilityCard = ({ student, opportunity }) => {
  const { isEligible, checks, failedReasons } = evaluateEligibility(student, opportunity);

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-header" style={{
        backgroundColor: isEligible ? 'var(--color-success-light)' : 'var(--color-danger-light)',
        borderColor: isEligible ? 'var(--color-success)' : 'var(--color-danger)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isEligible ? (
            <CheckCircle2 size={18} color="var(--color-success-text)" />
          ) : (
            <XCircle size={18} color="var(--color-danger-text)" />
          )}
          <span style={{
            fontWeight: 700,
            fontSize: 14,
            color: isEligible ? 'var(--color-success-text)' : 'var(--color-danger-text)'
          }}>
            Placement Eligibility Status: {isEligible ? 'Eligible to Apply' : 'Not Eligible'}
          </span>
        </div>
        <span className={`badge ${isEligible ? 'badge-success' : 'badge-danger'}`}>
          {isEligible ? 'Verified Match' : `${failedReasons.length} Criteria Unmet`}
        </span>
      </div>

      <div className="card-body" style={{ padding: 16 }}>
        <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginBottom: 12 }}>
          CampusOS verifies your actual academic records against <strong>{opportunity.companyName}</strong>'s
          mandated placement parameters before allowing application submission.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table className="eligibility-table">
            <thead>
              <tr>
                <th>Criterion</th>
                <th>Company Mandate</th>
                <th>Your Academic Record</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {checks.map((c, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{c.criterion}</td>
                  <td>{c.required}</td>
                  <td style={{ fontWeight: 500 }}>{c.studentValue}</td>
                  <td>
                    {c.passed ? (
                      <span className="badge badge-success" style={{ gap: 4 }}>
                        <CheckCircle2 size={12} /> Passed
                      </span>
                    ) : (
                      <span className="badge badge-danger" style={{ gap: 4 }}>
                        <XCircle size={12} /> Failed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!isEligible && (
          <div style={{
            marginTop: 14,
            padding: '10px 14px',
            backgroundColor: 'var(--color-surface-subtle)',
            borderRadius: 'var(--radius-sm)',
            borderLeft: '3px solid var(--color-danger)',
            fontSize: 12
          }}>
            <strong style={{ color: 'var(--color-danger-text)' }}>Ineligibility Explanation:</strong>
            <ul style={{ paddingLeft: 18, marginTop: 4, color: 'var(--color-text-secondary)' }}>
              {failedReasons.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
