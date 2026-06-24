import React from 'react';
import { FileDown, Rocket, CheckCircle2, Copy } from 'lucide-react';
import type { CompanyIntelligence } from '../types';

interface FinalOutputPanelProps {
  isVisible: boolean;
  intelligence: CompanyIntelligence | null;
}

export const FinalOutputPanel: React.FC<FinalOutputPanelProps> = ({ isVisible, intelligence }) => {
  if (!isVisible || !intelligence) return null;

  return (
    <div className="glass-card animate-slide-up" style={{ marginTop: '2rem', border: '1px solid var(--success)', background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.05) 0%, rgba(10, 15, 28, 0.9) 100%)' }}>
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.75rem', color: 'var(--success)' }}>
          <CheckCircle2 size={32} />
          Campaign Package Generated
        </h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary">
            <Copy size={16} /> Copy All
          </button>
          <button className="btn btn-primary" style={{ background: 'var(--success)', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>
            <Rocket size={16} /> Deploy Campaign
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Research Summary</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {intelligence.research}
            </p>
          </div>
          
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h4 style={{ color: 'var(--warning)', marginBottom: '1rem' }}>Strategy</h4>
            <ul style={{ fontSize: '0.9rem', color: 'var(--text-muted)', paddingLeft: '1.2rem' }}>
              <li><strong>Business Value:</strong> {intelligence.campaignStrategy.businessValueSummary}</li>
              <li><strong>Follow-ups:</strong> {intelligence.campaignStrategy.followUpSchedule.join(' | ')}</li>
            </ul>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(0,0,0,0.4)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--success)', fontWeight: 'bold' }}>Quality Score: {intelligence.qualityReview.overallScore}%</div>
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileDown size={20} /> Final Email Draft
          </h4>
          <div style={{ fontFamily: 'monospace', fontSize: '1rem', lineHeight: 1.6, color: 'var(--text-main)', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <p><strong>Subject:</strong> {intelligence.emailDraft.subject}</p>
            <br />
            <div style={{ whiteSpace: 'pre-wrap' }}>
              {intelligence.emailDraft.body}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
