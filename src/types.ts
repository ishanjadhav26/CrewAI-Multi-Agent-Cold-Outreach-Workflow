export type AgentStatus = 'pending' | 'active' | 'completed';

export interface WorkflowInputData {
  companyName: string;
  website: string;
  industry: string;
  targetContact?: string;
  targetRole?: string;
  campaignGoal: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'agent';
}

export interface AgentInfo {
  id: string;
  name: string;
  description: string;
}

export const AGENTS: AgentInfo[] = [
  { id: 'agent-1', name: 'Lead Research Agent', description: 'Researches company & analyzes website' },
  { id: 'agent-2', name: 'Prospect Intelligence Agent', description: 'Analyzes challenges & identifies opportunities' },
  { id: 'agent-3', name: 'Personalization Agent', description: 'Builds strategy & identifies outreach angles' },
  { id: 'agent-4', name: 'Email Generation Agent', description: 'Generates personalized outreach email' },
  { id: 'agent-5', name: 'Quality Review Agent', description: 'Grammar check, personalization validation, spam detection' },
  { id: 'agent-6', name: 'Campaign Strategy Agent', description: 'Generates CTA & follow-up strategy' }
];

export interface CompanyIntelligence {
  name: string;
  industry: string;
  research: string;
  prospectIntelligence: {
    challenges: string[];
    opportunities: string[];
  };
  personalizationStrategy: string;
  emailDraft: {
    subject: string;
    body: string;
  };
  qualityReview: {
    grammarScore: number;
    personalizationScore: number;
    engagementScore: number;
    spamRisk: 'Low' | 'Medium' | 'High';
    overallScore: number;
    comments: string;
  };
  campaignStrategy: {
    cta: string;
    followUpSchedule: string[];
    businessValueSummary: string;
    expectedBenefits: string[];
    nextActions: string[];
  };
}

export interface AppState {
  hasStarted: boolean;
  isComplete: boolean;
  currentStep: number;
  inputData: WorkflowInputData;
  agentStatuses: AgentStatus[];
  logs: LogEntry[];
  activeIntelligence: CompanyIntelligence | null;
}

export const COMPANY_DATABASE: Record<string, CompanyIntelligence> = {
  'lean summits': {
    name: 'Lean Summits',
    industry: 'Professional Events',
    research: 'Leadership conferences, business transformation summits, innovation programs, executive networking events.',
    prospectIntelligence: {
      challenges: ['Attendee engagement', 'Event follow-up', 'Lead qualification'],
      opportunities: ['AI-powered event engagement', 'Automated attendee nurturing', 'Smart lead scoring']
    },
    personalizationStrategy: 'Focus on improving event operations and attendee experience using AI.',
    emailDraft: {
      subject: 'Elevating Attendee Engagement at Lean Summits with AI',
      body: `Hi Team,

I've been following the exceptional executive networking events and business transformation summits hosted by Lean Summits. 

Hosting high-impact leadership conferences is no small feat, and I noticed that maximizing post-event follow-ups and attendee engagement can often stretch operations teams thin.

I believe there's a strong opportunity to integrate AI-powered event engagement and automated nurturing into your workflow. By implementing smart lead scoring and agentic follow-up sequences, we can dramatically increase attendee retention and ensure high-quality leads aren't lost in the post-summit shuffle.

I'd love the opportunity to contribute and discuss how tailored AI automation could further streamline your event operations. 

Are you open to a brief chat next week?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 99,
      personalizationScore: 96,
      engagementScore: 94,
      spamRisk: 'Low',
      overallScore: 96,
      comments: 'Excellent tone. Strong alignment with their core business of executive summits. Clear value proposition.'
    },
    campaignStrategy: {
      cta: 'Are you open to a brief chat next week?',
      followUpSchedule: ['Day 3: Case study on AI in events', 'Day 7: Value-add industry insights', 'Day 14: Final check-in'],
      businessValueSummary: 'Streamline post-event engagement to maximize attendee retention.',
      expectedBenefits: ['Increased follow-up rate', 'Higher quality lead scoring', 'Reduced manual operational workload'],
      nextActions: ['Deploy initial email', 'Prepare event automation case study', 'Schedule sequence in CRM']
    }
  },
  'openai': {
    name: 'OpenAI',
    industry: 'Artificial Intelligence',
    research: 'Leading AI research and deployment company focused on LLMs, reasoning models, multimodal systems, AI infrastructure, and developer platforms.',
    prospectIntelligence: {
      challenges: ['Scaling AI products', 'Developer ecosystem growth', 'Knowledge management'],
      opportunities: ['Agentic workflows', 'Internal AI automation', 'Advanced developer productivity systems']
    },
    personalizationStrategy: 'Focus on AI agents, developer tooling, and workflow automation.',
    emailDraft: {
      subject: 'Accelerating Agentic Workflows at OpenAI',
      body: `Hi Team,

I am deeply impressed by OpenAI's relentless pace in deploying reasoning models and expansive multimodal systems.

As you continue to scale your developer platforms, I imagine that managing rapid ecosystem growth and maintaining internal knowledge coherence becomes incredibly complex. 

I specialize in building advanced agentic workflows and developer productivity systems. I believe that integrating sophisticated internal AI automation can significantly streamline your knowledge management, allowing your engineering teams to focus purely on pushing the boundaries of AGI research.

I'd welcome the chance to share how my experience building multi-agent systems could support OpenAI's operational scale.

Would you be open to a quick introductory call?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 100,
      personalizationScore: 98,
      engagementScore: 95,
      spamRisk: 'Low',
      overallScore: 97,
      comments: 'Highly relevant industry terminology. Directly addresses their scale and developer ecosystem challenges.'
    },
    campaignStrategy: {
      cta: 'Would you be open to a quick introductory call?',
      followUpSchedule: ['Day 3: Share custom multi-agent architecture demo', 'Day 8: Follow up on developer productivity', 'Day 15: Breakup email'],
      businessValueSummary: 'Enhance internal operations via custom agentic automation.',
      expectedBenefits: ['Streamlined internal knowledge retrieval', 'Increased developer throughput', 'Better ecosystem management'],
      nextActions: ['Deploy initial email', 'Prepare technical portfolio', 'Queue follow-ups']
    }
  },
  'freshworks': {
    name: 'Freshworks',
    industry: 'SaaS / CRM',
    research: 'Customer engagement software, CRM systems, helpdesk solutions, and business automation platforms.',
    prospectIntelligence: {
      challenges: ['Lead qualification', 'Customer support efficiency', 'Workflow management'],
      opportunities: ['AI-powered CRM', 'Automated support systems', 'Intelligent lead scoring']
    },
    personalizationStrategy: 'Focus on customer engagement and business process automation.',
    emailDraft: {
      subject: 'Next-Gen AI Automation for Freshworks CRM',
      body: `Hi Team,

Freshworks has consistently set the standard for intuitive customer engagement software and helpdesk solutions.

With the rapid evolution of CRM platforms, I know that maintaining high customer support efficiency while accurately scaling lead qualification is a constant balancing act.

I build AI-powered business automation platforms. I believe there is an incredible opportunity to implement intelligent lead scoring and automated support systems directly into your existing workflow management, significantly reducing manual triage for your customers.

I would love to explore how my expertise in AI integrations could add tangible value to the Freshworks ecosystem.

Do you have 15 minutes available next Tuesday to connect?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 98,
      personalizationScore: 95,
      engagementScore: 92,
      spamRisk: 'Low',
      overallScore: 95,
      comments: 'Solid understanding of their CRM positioning. Good pivot to AI-powered support automation.'
    },
    campaignStrategy: {
      cta: 'Do you have 15 minutes available next Tuesday to connect?',
      followUpSchedule: ['Day 3: ROI calculation on automated support', 'Day 7: Quick nudge', 'Day 14: Final outreach'],
      businessValueSummary: 'Automate support triage and enhance CRM lead scoring.',
      expectedBenefits: ['Faster support ticket resolution', 'Higher lead conversion rate', 'Improved workflow automation'],
      nextActions: ['Send initial email', 'Draft CRM automation case study', 'Monitor open rates']
    }
  },
  'zomato': {
    name: 'Zomato',
    industry: 'Food Technology',
    research: 'Food delivery platform connecting restaurants and customers with logistics and recommendation systems.',
    prospectIntelligence: {
      challenges: ['Customer retention', 'Delivery optimization', 'Restaurant engagement'],
      opportunities: ['Recommendation systems', 'Predictive analytics', 'Customer behavior intelligence']
    },
    personalizationStrategy: 'Focus on AI-driven customer experience and operational optimization.',
    emailDraft: {
      subject: 'Optimizing Delivery Analytics & Retention at Zomato',
      body: `Hi Team,

Zomato's seamless logistics and dynamic restaurant recommendation systems have completely redefined food tech delivery.

In such a highly competitive market, I understand that driving customer retention and optimizing delivery routes are your most critical operational levers.

I specialize in building predictive analytics and customer behavior intelligence engines. By leveraging advanced AI to anticipate order patterns and refine restaurant engagement, we can proactively boost retention and streamline supply-side logistics before bottlenecks occur.

I would welcome the opportunity to discuss how a targeted AI integration could support Zomato's growth metrics.

Are you open to a brief chat to explore this further?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 99,
      personalizationScore: 97,
      engagementScore: 96,
      spamRisk: 'Low',
      overallScore: 97,
      comments: 'Excellent context regarding logistics and food tech challenges. Very strong AI optimization angle.'
    },
    campaignStrategy: {
      cta: 'Are you open to a brief chat to explore this further?',
      followUpSchedule: ['Day 2: Article on predictive analytics in food tech', 'Day 6: Value-prop reminder', 'Day 12: Final follow-up'],
      businessValueSummary: 'Drive retention via AI-powered predictive logistics.',
      expectedBenefits: ['Increased customer LTV', 'Optimized delivery routes', 'Better restaurant engagement'],
      nextActions: ['Deploy email', 'Gather delivery logistics case studies', 'Schedule CRM sequence']
    }
  },
  'infosys': {
    name: 'Infosys',
    industry: 'IT Services',
    research: 'Global technology consulting and digital transformation services company.',
    prospectIntelligence: {
      challenges: ['Knowledge management', 'Enterprise productivity', 'Resource allocation'],
      opportunities: ['Enterprise AI', 'Internal automation', 'Intelligent knowledge systems']
    },
    personalizationStrategy: 'Focus on digital transformation and enterprise AI adoption.',
    emailDraft: {
      subject: 'Scaling Enterprise AI & Internal Automation at Infosys',
      body: `Hi Team,

Infosys remains a global leader in executing massive digital transformation and technology consulting initiatives.

When managing resource allocation across thousands of enterprise projects, ensuring seamless knowledge management and high enterprise productivity is uniquely challenging.

I build intelligent knowledge systems and internal automation workflows. I see a massive opportunity to deploy specialized Enterprise AI agents that can rapidly synthesize internal project data, drastically reducing onboarding time and optimizing resource allocation across your global teams.

I would love to discuss how my background in multi-agent systems could accelerate your internal transformation goals.

Can we schedule a 15-minute introductory call?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 100,
      personalizationScore: 93,
      engagementScore: 91,
      spamRisk: 'Low',
      overallScore: 94,
      comments: 'Good understanding of enterprise scale. effectively targets resource allocation and knowledge transfer.'
    },
    campaignStrategy: {
      cta: 'Can we schedule a 15-minute introductory call?',
      followUpSchedule: ['Day 4: Share enterprise automation ROI', 'Day 9: Quick follow-up', 'Day 15: Last attempt'],
      businessValueSummary: 'Boost enterprise productivity via intelligent knowledge systems.',
      expectedBenefits: ['Reduced employee onboarding time', 'Optimized global resource allocation', 'Faster data retrieval'],
      nextActions: ['Deploy initial email', 'Prepare enterprise case study', 'Queue follow-ups']
    }
  },
  'amazon': {
    name: 'Amazon',
    industry: 'E-Commerce',
    research: 'Global e-commerce, cloud computing, logistics, and digital services company.',
    prospectIntelligence: {
      challenges: ['Inventory forecasting', 'Supply chain optimization', 'Customer personalization'],
      opportunities: ['AI-powered forecasting', 'Intelligent logistics', 'Recommendation engines']
    },
    personalizationStrategy: 'Focus on operational scale, AI optimization, and customer intelligence.',
    emailDraft: {
      subject: 'Next-Generation AI Forecasting & Logistics for Amazon',
      body: `Hi Team,

Amazon's mastery over global e-commerce logistics and cloud computing continues to set the benchmark for operational scale.

Even with world-class infrastructure, the complexity of hyper-accurate inventory forecasting and real-time supply chain optimization presents constant room for innovation.

I specialize in deploying AI-powered forecasting and intelligent logistics systems. By integrating advanced recommendation engines with predictive supply chain agents, we can anticipate localized demand spikes with greater granularity, further reducing fulfillment latency.

I would appreciate the chance to discuss how my expertise could add value to Amazon's continuous operational optimization.

Are you available for a brief discussion later this week?

Best regards,
Ishan Jadhav`
    },
    qualityReview: {
      grammarScore: 99,
      personalizationScore: 96,
      engagementScore: 95,
      spamRisk: 'Low',
      overallScore: 96,
      comments: 'Professional, confident tone. Highlights the scale of their supply chain and offers a clear predictive AI value-add.'
    },
    campaignStrategy: {
      cta: 'Are you available for a brief discussion later this week?',
      followUpSchedule: ['Day 3: Insight on localized demand forecasting', 'Day 7: Checking in', 'Day 14: Final message'],
      businessValueSummary: 'Enhance supply chain efficiency with predictive AI.',
      expectedBenefits: ['Reduced fulfillment latency', 'Hyper-accurate inventory forecasting', 'Improved recommendation accuracy'],
      nextActions: ['Deploy email', 'Prepare logistics AI brief', 'Schedule CRM sequence']
    }
  }
};

export const FALLBACK_INTELLIGENCE: CompanyIntelligence = {
  name: 'Unknown Company',
  industry: 'General Business',
  research: 'Analyzed public web presence, company background, and market positioning within their sector.',
  prospectIntelligence: {
    challenges: ['Manual outreach processes', 'Low conversion rates', 'Inefficient workflows'],
    opportunities: ['AI automation integration', 'Agentic workflow deployment', 'Predictive lead scoring']
  },
  personalizationStrategy: 'Focus on general operational efficiency and introducing AI automation to reduce manual workload.',
  emailDraft: {
    subject: 'Exploring AI Automation Opportunities',
    body: `Hi Team,

I've been reviewing your company's recent growth and am impressed by your market presence.

Many companies in your sector struggle with manual outreach processes and inefficient workflows as they scale. 

I specialize in building custom AI automation and agentic workflows. By integrating these systems, we can streamline your operations, improve conversion rates, and free up your team to focus on high-value tasks.

I would love to discuss how this approach could specifically benefit your organization.

Are you open to a brief chat next week?

Best regards,
Ishan Jadhav`
  },
  qualityReview: {
    grammarScore: 95,
    personalizationScore: 70,
    engagementScore: 80,
    spamRisk: 'Medium',
    overallScore: 82,
    comments: 'Generic fallback profile used. Tone is professional but lacks specific company context. Consider adding more details.'
  },
  campaignStrategy: {
    cta: 'Are you open to a brief chat next week?',
    followUpSchedule: ['Day 3: Standard follow-up', 'Day 7: Value proposition reminder', 'Day 14: Breakup email'],
    businessValueSummary: 'Introduce AI automation to improve general operational efficiency.',
    expectedBenefits: ['Reduced manual workload', 'Improved process consistency', 'Scalable outreach'],
    nextActions: ['Send email', 'Monitor response', 'Research company further']
  }
};
