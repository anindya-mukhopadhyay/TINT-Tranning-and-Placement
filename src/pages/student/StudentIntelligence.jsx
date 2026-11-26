import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  Compass,
  FileSearch,
  Cpu
} from 'lucide-react';

export const StudentIntelligence = () => {
  return (
    <div>
      <Breadcrumb items={[{ label: 'Student Portal', path: '/student/dashboard' }, { label: 'CampusOS Intelligence' }]} />

      <div className="page-header" style={{ marginTop: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 className="page-title">CampusOS Intelligence</h1>
            <span className="badge badge-warning" style={{ fontWeight: 700 }}>
              Future Feature • Conceptual Preview (Coming Soon)
            </span>
          </div>
          <p className="page-subtitle">
            Next-generation placement intelligence architecture (Planned for Build 2 AI rollout).
          </p>
        </div>
      </div>

      {/* Conceptual Notice Banner */}
      <div style={{
        backgroundColor: '#FFFBEB',
        border: '1px solid #FDE68A',
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        marginBottom: 20
      }}>
        <Cpu size={28} color="#D97706" style={{ flexShrink: 0 }} />
        <div>
          <h4 style={{ fontSize: 13.5, fontWeight: 700, color: '#92400E', margin: 0 }}>
            BUILD 1 Architecture Notice: Static Conceptual Mockup
          </h4>
          <p style={{ fontSize: 12, color: '#B45309', margin: '3px 0 0 0', lineHeight: 1.5 }}>
            In accordance with Enterprise Build 1 specifications, no machine learning models, LLM APIs, or automated scrapers are executed.
            The interface below illustrates the target design for future ATS parsing and skill gap analysis.
          </p>
        </div>
      </div>

      {/* AI Score Cards Preview */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
            AI Resume Quality Score
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--color-primary)', margin: '8px 0' }}>
            94<span style={{ fontSize: 16, color: 'var(--color-text-muted)' }}>/100</span>
          </div>
          <span className="badge badge-success">High ATS Compatibility</span>
          <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)', marginTop: 8 }}>
            Standard formatting, clean headings, verified academic metrics.
          </div>
        </div>

        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
            Overall Skill Match Index
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--color-success)', margin: '8px 0' }}>
            88%
          </div>
          <span className="badge badge-primary">Cloud &amp; Backend Engineering</span>
          <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)', marginTop: 8 }}>
            Extracted skills align with Microsoft, AWS, and TCS Digital profiles.
          </div>
        </div>

        <div className="card" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
            Opportunity Readiness
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--color-purple)', margin: '8px 0' }}>
            Tier-1
          </div>
          <span className="badge badge-warning">Interview Scheduled</span>
          <div style={{ fontSize: 11.5, color: 'var(--color-text-secondary)', marginTop: 8 }}>
            Recommended preparation: Operating systems virtual memory &amp; graphs.
          </div>
        </div>
      </div>

      {/* Two Columns: Skill Gap & Recommendations */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Left: Skill Gap Analysis */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <FileSearch size={16} color="var(--color-primary)" /> Planned Skill Gap Analysis
            </span>
            <span className="badge badge-neutral">AI Roadmap</span>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginBottom: 14 }}>
              Future releases will automatically extract competencies from verified resumes and compare them against historical recruitment benchmarks.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface-subtle)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
                  <span>Data Structures &amp; Algorithms</span>
                  <span style={{ color: 'var(--color-success)' }}>95% Match</span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  Binary Trees, Graphs, Dynamic Programming, Complexity Analysis
                </div>
              </div>

              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface-subtle)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
                  <span>Cloud Computing &amp; Microservices</span>
                  <span style={{ color: 'var(--color-primary)' }}>84% Match</span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  AWS EC2, S3, Docker, Container orchestration
                </div>
              </div>

              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface-subtle)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600 }}>
                  <span>System Design &amp; Concurrency</span>
                  <span style={{ color: 'var(--color-warning)' }}>68% Match (Gap Identified)</span>
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  Recommended: Attend Vikramaditya Roy's Saturday System Design extra classes.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Automated Discovery Concept */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              <Compass size={16} color="var(--color-primary)" /> Automated Company Opportunity Discovery Workflow
            </span>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginBottom: 14 }}>
              Institutional placement governance requires human-in-the-loop validation for all inbound opportunities:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}>
              <div style={{ padding: '10px 12px', borderLeft: '3px solid var(--color-primary)', backgroundColor: 'var(--color-surface-subtle)' }}>
                <strong>Stage 1: Inbound Collection</strong>
                <p style={{ margin: '2px 0 0 0', color: 'var(--color-text-muted)' }}>Corporate recruiters submit opportunities through Company Connect / Corridor.</p>
              </div>
              <div style={{ padding: '10px 12px', borderLeft: '3px solid var(--color-primary)', backgroundColor: 'var(--color-surface-subtle)' }}>
                <strong>Stage 2: Institutional Audit</strong>
                <p style={{ margin: '2px 0 0 0', color: 'var(--color-text-muted)' }}>Head TPO verifies CTC structure, bonds, academic criteria, and campus slotting.</p>
              </div>
              <div style={{ padding: '10px 12px', borderLeft: '3px solid var(--color-success)', backgroundColor: 'var(--color-surface-subtle)' }}>
                <strong>Stage 3: Verified Student Publication</strong>
                <p style={{ margin: '2px 0 0 0', color: 'var(--color-text-muted)' }}>Approved drives appear in student portals with rule-based criteria evaluations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
