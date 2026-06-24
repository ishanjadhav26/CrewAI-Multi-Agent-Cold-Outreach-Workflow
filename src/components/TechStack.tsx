import React from 'react';
import { Layers } from 'lucide-react';

export const TechStack: React.FC = () => {
  const technologies = [
    'CrewAI', 'LangGraph', 'LangChain', 'OpenAI', 'Anthropic Claude', 'FastAPI', 'Python', 'PostgreSQL', 'Redis'
  ];

  return (
    <div className="glass-card animate-slide-up stagger-4" style={{ padding: '2rem' }}>
      <div className="flex-center" style={{ marginBottom: '1.5rem', gap: '0.5rem' }}>
        <Layers color="var(--secondary)" />
        <h3 style={{ fontSize: '1.25rem' }}>Powered By</h3>
      </div>
      
      <div className="flex-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        {technologies.map((tech, index) => (
          <div key={tech} className="glass-panel" style={{ 
            padding: '0.5rem 1.25rem', 
            borderRadius: '99px',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--text-main)',
            animationDelay: `${0.1 * index}s`,
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
};
