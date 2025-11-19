export enum CategoryType {
  OPINION = "Opinion (Agree/Disagree)",
  DISCUSSION = "Discussion (Discuss both views)",
  ADVANTAGE_DISADVANTAGE = "Advantages and Disadvantages",
  PROBLEM_SOLUTION = "Problem and Solution",
  DOUBLE_QUESTION = "Double Question"
}

export interface TemplateStep {
  step: number;
  function: string;
  template: string;
}

export interface CategoryTemplate {
  intro: TemplateStep[];
  conclusion: TemplateStep[];
}

export interface Topic {
  id: number;
  category: CategoryType;
  title: string;
  question: string;
  vocabulary: {
    intro: string[];
    conclusion: string[];
  };
}

export type WritingPhase = 'idle' | 'intro' | 'conclusion' | 'review' | 'finished';