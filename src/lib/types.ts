export interface WorkflowRequest {
  projectIdea: string;
  targetTool: string;
  workflowType: string;
  techStack: string;
  skillLevel: string;
  timeline: string;
  constraints: string;
}

export interface Phase {
  title: string;
  goal: string;
  mainPrompt: string;
  acceptanceCriteria: string[];
  verificationPrompt: string;
  nextPrompt: string;
}

export interface WorkflowResponse {
  projectSummary: string;
  recommendedApproach: string;
  phases: Phase[];
  risks: string[];
  finalAdvice: string;
}
