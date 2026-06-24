import React from 'react';
import type { AgentStatus, CompanyIntelligence } from '../types';
import { FileText, Lightbulb, UserCheck, Mail, ShieldCheck, Target } from 'lucide-react';

interface AgentOutputsProps {
  statuses: AgentStatus[];
  intelligence: CompanyIntelligence | null;
}

export const AgentOutputs: React.FC<AgentOutputsProps> = ({ statuses, intelligence }) => {
  if (!intelligence) return null;

  const outputs = [
    {
      title: 'Company Research',
      icon: <FileText size={20} color="var(--primary)" />,
      content: (
        <>
          <p><strong>Company:</strong> {intelligence.name}</p>
          <p><strong>Industry:</strong> {intelligence.industry}</p>
          <p><strong>Summary:</strong> {intelligence.research}</p>
        </>
      )
    },
    {
      title: 'Prospect Intelligence',
      icon: <Lightbulb size={20} color="var(--warning)" />,
      content: (
        <>
          <p><strong>Challenges:</strong></p>
          <ul style={{ paddingLeft: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
            {intelligence.prospectIntelligence.challenges.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
          <p><strong>Opportunities:</strong></p>
          <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-muted)' }}>
            {intelligence.prospectIntelligence.opportunities.map((o, i) => <li key={i}>{o}</li>)}
          </ul>
        </>
      )
    },
    {
      title: 'Personalization Strategy',
      icon: <UserCheck size={20} color="var(--info)" />,
      content: (
        <>
          <p><strong>Strategy:</strong> {intelligence.personalizationStrategy}</p>
        </>
      )
    },
    {
      title: 'Email Draft',
      icon: <Mail size={20} color="var(--secondary)" />,
      content: (
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
          <p style={{ marginBottom: '0.5rem' }}><strong>Subject:</strong> {intelligence.emailDraft.subject}</p>
          <div style={{ whiteSpace: 'pre-wrap', color: 'var(--text-muted)' }}>
            {intelligence.emailDraft.body}
          </div>
        </div>
      )
    },
    {
      title: 'Quality Review',
      icon: <ShieldCheck size={20} color="var(--success)" />,
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.5rem' }}>
            <div className="glass-panel" style={{ padding: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', color: 'var(--success)', fontWeight: 'bold' }}>{intelligence.qualityReview.grammarScore}%</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Grammar</div>
            </div>
            <div className="glass-panel" style={{ padding: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', color: 'var(--success)', fontWeight: 'bold' }}>{intelligence.qualityReview.personalizationScore}%</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Personal</div>
            </div>
            <div className="glass-panel" style={{ padding: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', color: 'var(--success)', fontWeight: 'bold' }}>{intelligence.qualityReview.engagementScore}%</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Engage</div>
            </div>
            <div className="glass-panel" style={{ padding: '0.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', color: intelligence.qualityReview.spamRisk === 'Low' ? 'var(--success)' : 'var(--warning)', fontWeight: 'bold' }}>{intelligence.qualityReview.spamRisk}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Spam Risk</div>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '0.75rem', fontSize: '0.85rem' }}>
            <p style={{ color: 'var(--text-muted)' }}><strong>Comments:</strong> {intelligence.qualityReview.comments}</p>
          </div>
        </div>
      )
    },
    {
      title: 'Campaign Strategy',
      icon: <Target size={20} color="var(--primary)" />,
      content: (
        <div style={{ fontSize: '0.9rem' }}>
          <p style={{ marginBottom: '0.5rem' }}><strong>CTA:</strong> {intelligence.campaignStrategy.cta}</p>
          <p><strong>Next Actions:</strong></p>
          <ul style={{ paddingLeft: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
            {intelligence.campaignStrategy.nextActions.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
          <p style={{ color: 'var(--success)', marginTop: '1rem', fontWeight: 'bold' }}>✓ Package Ready for Deployment</p>
        </div>
      )
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
      {outputs.map((output, idx) => {
        const isCompleted = statuses[idx] === 'completed';
        
        if (!isCompleted) return null;

        return (
          <div key={idx} className="glass-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex-between" style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
                {output.icon}
                {output.title}
              </h4>
              <span className="badge badge-success">Completed</span>
            </div>
            <div style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-main)' }}>
              {output.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
