import React, { useState, useCallback } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { AGENTS, COMPANY_DATABASE, FALLBACK_INTELLIGENCE } from './types';
import type { AppState, WorkflowInputData, LogEntry } from './types';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  
  const [state, setState] = useState<AppState>({
    hasStarted: false,
    isComplete: false,
    currentStep: -1,
    inputData: {
      companyName: '',
      website: '',
      industry: '',
      targetContact: '',
      targetRole: '',
      campaignGoal: ''
    },
    agentStatuses: Array(6).fill('pending'),
    logs: [],
    activeIntelligence: null
  });

  const addLog = useCallback((message: string, type: LogEntry['type']) => {
    setState(prev => ({
      ...prev,
      logs: [...prev.logs, {
        id: Math.random().toString(36).substring(7),
        timestamp: new Date().toLocaleTimeString(),
        message,
        type
      }]
    }));
  }, []);

  const runWorkflow = useCallback(async (companyName: string) => {
    // Find intelligence data based on company name
    const normalizedName = companyName.toLowerCase().trim();
    const activeIntelligence = COMPANY_DATABASE[normalizedName] || {
      ...FALLBACK_INTELLIGENCE,
      name: companyName || FALLBACK_INTELLIGENCE.name
    };

    // Reset state for new run
    setState(prev => ({
      ...prev,
      hasStarted: true,
      isComplete: false,
      currentStep: 0,
      agentStatuses: Array(6).fill('pending'),
      logs: [],
      activeIntelligence
    }));

    addLog('System initialized. Starting multi-agent workflow...', 'info');
    addLog(`Targeting company profile: ${activeIntelligence.name}`, 'info');

    for (let i = 0; i < AGENTS.length; i++) {
      // Set current agent to active
      setState(prev => {
        const newStatuses = [...prev.agentStatuses];
        newStatuses[i] = 'active';
        return { ...prev, currentStep: i, agentStatuses: newStatuses };
      });

      addLog(`[${AGENTS[i].name}] Started task: ${AGENTS[i].description}`, 'agent');

      // Simulate work
      await new Promise(resolve => setTimeout(resolve, 2000));

      addLog(`[${AGENTS[i].name}] Completed task successfully.`, 'success');

      // Set agent to completed
      setState(prev => {
        const newStatuses = [...prev.agentStatuses];
        newStatuses[i] = 'completed';
        return { ...prev, agentStatuses: newStatuses };
      });

      // Small pause before next agent
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    addLog('All agents completed their tasks. Generating final campaign package.', 'success');
    
    setState(prev => ({
      ...prev,
      isComplete: true,
      currentStep: 6 // done
    }));
  }, [addLog]);

  const handleStartWorkflow = (data: WorkflowInputData) => {
    setState(prev => ({ ...prev, inputData: data }));
    runWorkflow(data.companyName);
  };

  return (
    <>
      {!showDashboard ? (
        <LandingPage onLaunch={() => setShowDashboard(true)} />
      ) : (
        <div className="animate-fade-in">
          <Dashboard state={state} onStart={handleStartWorkflow} />
        </div>
      )}
    </>
  );
}

export default App;
