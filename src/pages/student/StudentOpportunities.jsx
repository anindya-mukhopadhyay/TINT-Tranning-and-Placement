import React, { useState, useMemo } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { FilterBar } from '../../components/common/FilterBar';
import { OpportunityCard } from '../../components/student/OpportunityCard';
import { EmptyState } from '../../components/common/EmptyState';
import { evaluateEligibility } from '../../services/storageService';
import { Briefcase, CheckCircle2 } from 'lucide-react';

export const StudentOpportunities = () => {
  const { opportunities, students, applications } = useAppData();
  const { addToast } = useToast();
  const student = students.find(s => s.id === 'STU-2021-001') || students[0] || {};

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedWorkMode, setSelectedWorkMode] = useState('');
  const [eligibleOnly, setEligibleOnly] = useState(false);

  const studentApps = applications.filter(a => a.studentId === student.id);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(opp => {
      if (opp.status !== 'Published') return false;

      // search
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matches = opp.companyName.toLowerCase().includes(q) ||
          opp.jobRole.toLowerCase().includes(q) ||
          opp.jobLocation.toLowerCase().includes(q) ||
          (opp.requiredSkills || []).some(s => s.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // dept filter
      if (selectedDept && !(opp.eligibleDepartments || []).includes(selectedDept) && !(opp.eligibleDepartments || []).includes('All')) {
        return false;
      }

      // mode filter
      if (selectedWorkMode && opp.workMode !== selectedWorkMode) {
        return false;
      }

      // eligibility filter
      if (eligibleOnly) {
        const { isEligible } = evaluateEligibility(student, opp);
        if (!isEligible) return false;
      }

      return true;
    });
  }, [opportunities, searchTerm, selectedDept, selectedWorkMode, eligibleOnly, student]);

  const handleSave = (opp) => {
    addToast(`Saved opportunity: ${opp.companyName} (${opp.jobRole}) to your bookmarks`, 'info');
  };

  const filterConfigs = [
    {
      label: 'All Departments',
      value: selectedDept,
      onChange: setSelectedDept,
      options: [
        { label: 'Computer Science (CSE)', value: 'CSE' },
        { label: 'Information Technology (IT)', value: 'IT' },
        { label: 'Electronics & Comm (ECE)', value: 'ECE' },
        { label: 'Electrical Engg (EE)', value: 'EE' },
        { label: 'Mechanical Engg (ME)', value: 'ME' }
      ]
    },
    {
      label: 'All Work Modes',
      value: selectedWorkMode,
      onChange: setSelectedWorkMode,
      options: [
        { label: 'Hybrid', value: 'Hybrid' },
        { label: 'Onsite', value: 'Onsite' },
        { label: 'Remote', value: 'Remote' }
      ]
    }
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'Placement Opportunities' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <h1 className="page-title">Placement &amp; Internship Opportunities</h1>
          <p className="page-subtitle">
            All opportunities officially vetted and approved by the TPO placement cell for batch 2025.
          </p>
        </div>
      </div>

      {/* Filter Bar with Eligibility Toggle */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search by company, role, location, or skills..."
        filters={filterConfigs}
        onReset={() => {
          setSearchTerm('');
          setSelectedDept('');
          setSelectedWorkMode('');
          setEligibleOnly(false);
        }}
        extraActions={
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
            padding: '6px 10px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: eligibleOnly ? 'var(--color-primary-light)' : 'transparent',
            color: eligibleOnly ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            border: '1px solid var(--color-border)'
          }}>
            <input
              type="checkbox"
              checked={eligibleOnly}
              onChange={(e) => setEligibleOnly(e.target.checked)}
            />
            <span>Show Eligible Only</span>
          </label>
        }
      />

      {/* Opportunities Grid */}
      {filteredOpportunities.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No Opportunities Match Criteria"
          description="Try resetting your department or keyword filters to browse all campus drives."
          actionLabel="Reset All Filters"
          onAction={() => {
            setSearchTerm('');
            setSelectedDept('');
            setSelectedWorkMode('');
            setEligibleOnly(false);
          }}
        />
      ) : (
        <div className="grid-3" style={{ marginBottom: 32 }}>
          {filteredOpportunities.map(opp => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              student={student}
              isApplied={studentApps.some(a => a.opportunityId === opp.id)}
              onSave={handleSave}
            />
          ))}
        </div>
      )}
    </div>
  );
};
