import React, { useState } from 'react';
import { Play, Building2, Globe, Briefcase, UserSquare2, Target, Focus } from 'lucide-react';
import type { WorkflowInputData } from '../types';

interface WorkflowInputProps {
  onStart: (data: WorkflowInputData) => void;
  disabled: boolean;
}

export const WorkflowInput: React.FC<WorkflowInputProps> = ({ onStart, disabled }) => {
  const [formData, setFormData] = useState<WorkflowInputData>({
    companyName: '',
    website: '',
    industry: '',
    targetContact: '',
    targetRole: '',
    campaignGoal: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(formData);
  };

  return (
    <div className="glass-card animate-slide-up stagger-1">
      <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
          <Target color="var(--primary)" />
          Campaign Configuration
        </h3>
        <span className="badge badge-info">Awaiting Input</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">
              <Building2 size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Company Name
            </label>
            <input type="text" name="companyName" className="form-input" value={formData.companyName} onChange={handleChange} disabled={disabled} required placeholder="e.g. Lean Summits, OpenAI" />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <Globe size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Website
            </label>
            <input type="url" name="website" className="form-input" value={formData.website} onChange={handleChange} disabled={disabled} required placeholder="https://" />
          </div>

          <div className="form-group">
            <label className="form-label">
              <Briefcase size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Industry
            </label>
            <select name="industry" className="form-input" value={formData.industry} onChange={handleChange} disabled={disabled} required style={{ appearance: 'none', background: 'rgba(0,0,0,0.2)' }}>
              <option value="" disabled>Select Industry</option>
              <option value="Professional Events">Professional Events</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="SaaS / CRM">SaaS / CRM</option>
              <option value="Food Technology">Food Technology</option>
              <option value="IT Services">IT Services</option>
              <option value="E-Commerce">E-Commerce</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              <UserSquare2 size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Target Contact <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Optional)</span>
            </label>
            <input type="text" name="targetContact" className="form-input" value={formData.targetContact} onChange={handleChange} disabled={disabled} />
          </div>

          <div className="form-group">
            <label className="form-label">
              <Focus size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Target Role <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(Optional)</span>
            </label>
            <input type="text" name="targetRole" className="form-input" value={formData.targetRole} onChange={handleChange} disabled={disabled} />
          </div>

          <div className="form-group">
            <label className="form-label">
              <Target size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>
              Campaign Goal
            </label>
            <input type="text" name="campaignGoal" className="form-input" value={formData.campaignGoal} onChange={handleChange} disabled={disabled} required placeholder="e.g. Schedule discovery call" />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }} disabled={disabled}>
          <Play size={20} fill={disabled ? 'none' : 'currentColor'} />
          {disabled ? 'Workflow Running...' : 'Start Multi-Agent Workflow'}
        </button>
      </form>
    </div>
  );
};
