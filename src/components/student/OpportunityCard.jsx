import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, MapPin, Calendar, Clock, ArrowRight, CheckCircle2, Bookmark } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { evaluateEligibility } from '../../services/storageService';

export const OpportunityCard = ({ opportunity, student, isApplied = false, onSave = null }) => {
  const navigate = useNavigate();
  const { isEligible } = evaluateEligibility(student, opportunity);

  return (
    <div className="card" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 18,
      gap: 14,
      transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)'
    }}>
      <div>
        {/* Header: Company & Badges */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 14,
              border: '1px solid var(--color-border)'
            }}>
              {opportunity.companyName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }}>
                {opportunity.companyName}
              </h4>
              <span style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                {opportunity.jobType || 'Full-Time'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {isApplied ? (
              <span className="badge badge-info">Applied</span>
            ) : isEligible ? (
              <span className="badge badge-success">Eligible</span>
            ) : (
              <span className="badge badge-danger">Not Eligible</span>
            )}
          </div>
        </div>

        {/* Role & CTC */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--color-dark-blue)', marginBottom: 4 }}>
            {opportunity.jobRole}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary)' }}>
              {opportunity.ctc}
            </span>
            {opportunity.stipend && (
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                ({opportunity.stipend})
              </span>
            )}
          </div>
        </div>

        {/* Quick Meta */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 6,
          fontSize: 11.5,
          color: 'var(--color-text-secondary)',
          backgroundColor: 'var(--color-surface-subtle)',
          padding: '8px 10px',
          borderRadius: 'var(--radius-sm)',
          marginBottom: 12
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={13} color="var(--color-text-muted)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {opportunity.jobLocation}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Clock size={13} color="var(--color-text-muted)" />
            <span>Mode: {opportunity.workMode}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Calendar size={13} color="var(--color-text-muted)" />
            <span>Deadline: {opportunity.applicationDeadline}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Building2 size={13} color="var(--color-text-muted)" />
            <span>Min CGPA: {opportunity.requiredCgpa}</span>
          </div>
        </div>

        {/* Eligible Depts */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {(opportunity.eligibleDepartments || []).map((dept, idx) => (
            <span key={idx} className="badge badge-neutral" style={{ fontSize: 10 }}>
              {dept}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        borderTop: '1px solid var(--color-border-subtle)'
      }}>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onSave && onSave(opportunity)}
          title="Save opportunity"
          style={{ fontSize: 12 }}
        >
          <Bookmark size={13} /> Save
        </button>

        <Link
          to={`/student/opportunities/${opportunity.id}`}
          className="btn btn-primary btn-sm"
          style={{ gap: 4 }}
        >
          <span>View Details &amp; Apply</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
};
