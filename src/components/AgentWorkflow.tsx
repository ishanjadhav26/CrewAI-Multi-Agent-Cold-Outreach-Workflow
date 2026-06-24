import React from 'react';
import { AGENTS } from '../types';
import type { AgentStatus } from '../types';
import { CheckCircle2, CircleDashed, Loader2, Cpu } from 'lucide-react';

interface AgentWorkflowProps {
  statuses: AgentStatus[];
  currentStep: number;
}

export const AgentWorkflow: React.FC<AgentWorkflowProps> = ({ statuses, currentStep }) => {
  const progress = currentStep === 6 ? 100 : Math.round((currentStep / AGENTS.length) * 100);

  return (
    <div className="glass-card animate-slide-up stagger-2">
      <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu color="var(--secondary)" />
          <h3 style={{ fontSize: '1.25rem' }}>Multi-Agent System Pipeline</h3>
        </div>
        <div style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          {progress}% Complete
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '6px', background: 'var(--border-color)', borderRadius: '99px', marginBottom: '2rem', overflow: 'hidden' }}>
        <div style={{ 
          height: '100%', 
          background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)',
          width: `${progress}%`,
          transition: 'width 0.5s ease-in-out',
          boxShadow: '0 0 10px var(--primary-glow)'
        }}></div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
        {/* Connecting Line */}
        <div style={{ position: 'absolute', top: '1rem', bottom: '1rem', left: '1.5rem', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>
        
        {AGENTS.map((agent, index) => {
          const status = statuses[index] || 'pending';
          const isActive = index === currentStep;
          
          let icon;
          let borderClass = 'var(--border-color)';
          let bgClass = 'rgba(255, 255, 255, 0.02)';

          if (status === 'completed') {
            icon = <CheckCircle2 size={20} color="var(--success)" />;
            borderClass = 'var(--success)';
            bgClass = 'var(--success-bg)';
          } else if (status === 'active') {
            icon = <Loader2 size={20} color="var(--primary)" className="animate-float" style={{ animation: 'spin 2s linear infinite' }} />;
            borderClass = 'var(--primary)';
            bgClass = 'rgba(99, 102, 241, 0.1)';
          } else {
            icon = <CircleDashed size={20} color="var(--text-muted)" />;
          }

          return (
            <div key={agent.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
              <div style={{ 
                width: '3rem', height: '3rem', borderRadius: '50%', 
                background: 'var(--bg-dark)', border: `2px solid ${borderClass}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: isActive ? '0 0 15px var(--primary-glow)' : 'none',
                transition: 'all 0.3s ease'
              }}>
                {icon}
              </div>
              
              <div className="glass-panel" style={{ 
                flex: 1, padding: '1rem 1.5rem', 
                background: bgClass,
                borderColor: isActive ? 'var(--primary)' : 'var(--border-color)',
                boxShadow: isActive ? '0 0 20px var(--primary-glow)' : 'none',
                transform: isActive ? 'scale(1.02) translateX(10px)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}>
                <div className="flex-between">
                  <div>
                    <h4 style={{ color: isActive ? 'var(--primary)' : 'var(--text-main)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>
                      {agent.name}
                    </h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{agent.description}</p>
                  </div>
                  <span className={`badge ${status === 'completed' ? 'badge-success' : status === 'active' ? 'badge-info' : ''}`} style={{ opacity: status === 'pending' ? 0.5 : 1 }}>
                    {status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
