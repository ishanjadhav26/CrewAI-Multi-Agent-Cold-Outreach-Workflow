import React, { useEffect, useRef } from 'react';
import { Terminal, Activity, Check, AlertCircle } from 'lucide-react';
import type { LogEntry } from '../types';

interface MonitorPanelProps {
  logs: LogEntry[];
}

export const MonitorPanel: React.FC<MonitorPanelProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass-card animate-slide-up stagger-3" style={{ display: 'flex', flexDirection: 'column', height: '400px' }}>
      <div className="flex-between" style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
          <Terminal color="var(--primary)" />
          Live Monitor Panel
        </h3>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--success)' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }} className="animate-pulse"></span>
          System Online
        </span>
      </div>

      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '0.5rem' }}>
        {logs.length === 0 ? (
          <div style={{ margin: 'auto', color: 'var(--text-muted)', textAlign: 'center' }}>
            <Activity size={32} style={{ margin: '0 auto 0.5rem auto', opacity: 0.5 }} />
            <p>Awaiting workflow initialization...</p>
          </div>
        ) : (
          logs.map((log) => {
            let Icon = Activity;
            let color = 'var(--text-muted)';
            
            if (log.type === 'success') {
              Icon = Check;
              color = 'var(--success)';
            } else if (log.type === 'agent') {
              Icon = Terminal;
              color = 'var(--primary)';
            } else if (log.type === 'warning') {
              Icon = AlertCircle;
              color = 'var(--warning)';
            }

            return (
              <div key={log.id} className="animate-fade-in" style={{ display: 'flex', gap: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '0.25rem', fontFamily: 'monospace' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>[{log.timestamp}]</span>
                <span style={{ color }}><Icon size={16} /></span>
                <span style={{ color: log.type === 'agent' ? 'var(--primary)' : 'var(--text-main)', fontSize: '0.9rem', lineHeight: 1.4 }}>
                  {log.message}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
