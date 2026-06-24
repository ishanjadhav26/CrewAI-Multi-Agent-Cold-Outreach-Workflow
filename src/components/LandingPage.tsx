import React from 'react';
import { Bot, Sparkles, Activity, Workflow } from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunch }) => {
  return (
    <div className="container flex-center" style={{ minHeight: '100vh', flexDirection: 'column' }}>
      <div className="glass-card animate-slide-up" style={{ textAlign: 'center', maxWidth: '800px', padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '200px', height: '200px', background: 'var(--primary-glow)', filter: 'blur(100px)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(139, 92, 246, 0.4)', filter: 'blur(100px)', borderRadius: '50%' }}></div>
        
        <div className="flex-center animate-float" style={{ marginBottom: '1.5rem', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
            <Bot size={48} color="var(--primary)" />
          </div>
          <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
            <Workflow size={48} color="var(--secondary)" />
          </div>
        </div>

        <h1 className="text-gradient" style={{ fontSize: '4rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          OutreachAI
        </h1>
        
        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
          Multi-Agent Cold Outreach Automation Powered by Agentic AI
        </h2>
        
        <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
          Automate prospect research, lead analysis, personalized outreach generation, and campaign preparation using intelligent AI agents.
        </p>
        
        <div className="flex-center" style={{ gap: '1.5rem' }}>
          <button className="btn btn-primary" onClick={onLaunch} style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            <Sparkles size={20} />
            Launch Platform
          </button>
          <button className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            <Activity size={20} />
            View Agent Workflow
          </button>
        </div>
      </div>
    </div>
  );
};
