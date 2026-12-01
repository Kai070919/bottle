export interface MetricItem {
  label: string;
  value: string;
  unit: string;
  context: string;
}

export interface ProblemItem {
  title: string;
  description: string;
  impact: string;
}

export interface CompetitorComparison {
  name: string;
  position: string;
  strength: string;
  weakness: string;
  ourAdvantage: string;
}

export interface JourneyStage {
  stage: string;
  touchpoint: string;
  keyAction: string;
  solution: string;
}

export interface StrategicPillar {
  number: string;
  title: string;
  tagline: string;
  description: string;
  initiatives: {
    name: string;
    output: string;
    kpiTarget: string;
  }[];
  owner: string;
}

export interface MilestoneItem {
  title: string;
  date: string;
  status: 'completed' | 'in-progress' | 'planned';
  deliverable: string;
}

export interface TimelinePhase {
  phase: string;
  period: string;
  focus: string;
  milestones: MilestoneItem[];
}

export interface BudgetCategory {
  name: string;
  percentage: number;
  amount: number;
  description: string;
}

export interface KpiMetric {
  name: string;
  baseline: string;
  target: string;
  timeHorizon: string;
  verification: string;
}

export interface KpiCategory {
  category: string;
  metrics: KpiMetric[];
}

export interface RiskItem {
  risk: string;
  category: '市場' | '技術' | '營運' | '財務' | '法規';
  probability: '低' | '中' | '高';
  impact: '低' | '中' | '高';
  mitigation: string;
  contingency: string;
}

export interface TeamMember {
  name: string;
  role: string;
  responsibility: string;
  experience: string;
}

export interface Proposal {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  department: string;
  leadAuthor: string;
  leadRole: string;
  date: string;
  status: string;
  tags: string[];
  headlineMetrics: MetricItem[];
  executiveSummary: {
    background: string;
    problemStatements: ProblemItem[];
    strategicImperative: string;
    visionGoal: string;
  };
  marketAnalysis: {
    summary: string;
    tam: { value: string; label: string; note: string };
    sam: { value: string; label: string; note: string };
    som: { value: string; label: string; note: string };
    trends: { trend: string; implication: string }[];
    competitors: CompetitorComparison[];
  };
  targetPersona: {
    segment: string;
    demographics: string;
    primaryGoals: string[];
    frustrations: string[];
    decisionTriggers: string[];
    journey: JourneyStage[];
  };
  strategicPillars: StrategicPillar[];
  timeline: TimelinePhase[];
  budget: {
    totalFormatted: string;
    totalNumber: number;
    currency: string;
    categories: BudgetCategory[];
    roiDefaults: {
      budget: number;
      avgOrderValue: number;
      targetCustomers: number;
      conversionRate: number;
    };
  };
  kpis: KpiCategory[];
  risks: RiskItem[];
  team: TeamMember[];
}
