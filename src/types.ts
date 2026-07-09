export interface AssessmentSolution {
  id: string;
  title: string;
  description: string;
  subtext: string;
  iconName: string;
  color: string;
  sampleQuestions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface ComparisonRow {
  traditionalText: string;
  learningLabsText: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  expandedDetails: string;
  iconName: string;
  badge: string;
}

export interface ImpactMetric {
  value: string;
  title: string;
  description: string;
  color: string;
}

export interface ResourceCard {
  title: string;
  category: string;
  description: string;
  readTime: string;
  badge: string;
  iconName: string;
}

export interface CandidateScore {
  technical: number;
  behavioral: number;
  communication: number;
  overall: number;
}
