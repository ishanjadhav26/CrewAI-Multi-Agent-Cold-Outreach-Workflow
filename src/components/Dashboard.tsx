import React from 'react';
import { WorkflowInput } from './WorkflowInput';
import { AgentWorkflow } from './AgentWorkflow';
import { MonitorPanel } from './MonitorPanel';
import { AgentOutputs } from './AgentOutputs';
import { TechStack } from './TechStack';
import { FinalOutputPanel } from './FinalOutputPanel';
import type { AppState, WorkflowInputData } from '../types';

interface DashboardProps {
  state: AppState;
  onStart: (data: WorkflowInputData) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ state, onStart }) => {
  return (
    <div className="container" style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="flex-between">
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>OutreachAI</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="badge badge-success">System Online</div>
          <div className="badge badge-info">{state.hasStarted ? 'Workflow Active' : 'Idle'}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <WorkflowInput onStart={onStart} disabled={state.hasStarted && !state.isComplete} />
          {state.hasStarted && <AgentWorkflow statuses={state.agentStatuses} currentStep={state.currentStep} />}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <MonitorPanel logs={state.logs} />
          {state.hasStarted && <AgentOutputs statuses={state.agentStatuses} intelligence={state.activeIntelligence} />}
        </div>
      </div>

      <FinalOutputPanel isVisible={state.isComplete} intelligence={state.activeIntelligence} />
      
      <TechStack />
    </div>
  );
};
