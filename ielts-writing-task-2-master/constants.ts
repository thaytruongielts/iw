import { CategoryType, Topic, CategoryTemplate } from './types';

export const CATEGORY_TEMPLATES: Record<CategoryType, CategoryTemplate> = {
  [CategoryType.OPINION]: {
    intro: [
      { step: 1, function: "General Statement", template: "In recent years, there has been a growing discussion/trend regarding the view that..." },
      { step: 2, function: "Specific Thesis Setup", template: "While some people argue that..., this essay completely agrees/disagrees with the view that..." },
      { step: 3, function: "Thesis Statement", template: "This essay will demonstrate the reasons for this stance and conclude that..." }
    ],
    conclusion: [
      { step: 1, function: "Reiterate Key Areas", template: "In conclusion, it is clear that the arguments for/against... are substantial." },
      { step: 2, function: "Restate Thesis", template: "Even though the opposing arguments about... are valid, this confirms that... is the strongest factor." },
      { step: 3, function: "Final Comment", template: "Ultimately, it is essential that... is given priority to ensure..." }
    ]
  },
  [CategoryType.DISCUSSION]: {
    intro: [
      { step: 1, function: "General Statement", template: "In recent years, there has been a growing discussion/trend regarding whether..." },
      { step: 2, function: "Specific Thesis Setup", template: "While some people argue that..., others strongly believe that..." },
      { step: 3, function: "Thesis Statement", template: "This essay will discuss both viewpoints and conclude with a personal opinion on whether..." }
    ],
    conclusion: [
      { step: 1, function: "Reiterate Key Areas", template: "In conclusion, it is clear that... and... are the primary arguments concerning this debate." },
      { step: 2, function: "Restate Thesis", template: "Even though the arguments for... are compelling, this confirms that the overall benefits/drawbacks of... are more significant." },
      { step: 3, function: "Final Comment", template: "Ultimately, it is essential that the long-term impacts of... are carefully considered to ensure..." }
    ]
  },
  [CategoryType.ADVANTAGE_DISADVANTAGE]: {
    intro: [
      { step: 1, function: "General Statement", template: "In recent years, there has been a growing discussion/trend regarding the phenomenon of..." },
      { step: 2, function: "Specific Thesis Setup", template: "While some people argue for the benefits of..., others express concern over the potential drawbacks of..." },
      { step: 3, function: "Thesis Statement", template: "This essay will discuss the main advantages and disadvantages of... and conclude that the benefits/drawbacks outweigh the opposite." }
    ],
    conclusion: [
      { step: 1, function: "Reiterate Key Areas", template: "In conclusion, it is clear that the advantages of... and the disadvantages of... are substantial factors to consider." },
      { step: 2, function: "Restate Thesis", template: "Even though the issue has clear drawbacks/benefits in terms of..., this confirms that the overall impact on... is more significant." },
      { step: 3, function: "Final Comment", template: "Ultimately, it is essential that... is properly managed to ensure the maximum benefit and minimum risk to..." }
    ]
  },
  [CategoryType.PROBLEM_SOLUTION]: {
    intro: [
      { step: 1, function: "General Statement", template: "In recent years, there has been a growing discussion/trend regarding the serious problem of... in many societies." },
      { step: 2, function: "Specific Thesis Setup", template: "This problem is caused by several factors, and requires immediate action from..." },
      { step: 3, function: "Thesis Statement", template: "This essay will examine the primary causes of... and propose practical solutions to mitigate this pervasive issue." }
    ],
    conclusion: [
      { step: 1, function: "Reiterate Key Areas", template: "In conclusion, it is clear that... and... are the primary factors contributing to the problem of..." },
      { step: 2, function: "Restate Thesis", template: "Even though the complexity of... is high, this confirms that immediate steps such as... and... are vital." },
      { step: 3, function: "Final Comment", template: "Ultimately, it is essential that... is given priority to ensure a sustainable solution for..." }
    ]
  },
  [CategoryType.DOUBLE_QUESTION]: {
    intro: [
      { step: 1, function: "General Statement", template: "In recent years, there has been a growing discussion/trend regarding the phenomenon of..." },
      { step: 2, function: "Specific Thesis Setup", template: "This trend raises two key questions: Why is this happening, and what is the impact on...?" },
      { step: 3, function: "Thesis Statement", template: "This essay will first analyze the reasons behind... and then discuss the potential consequences/implications of this development." }
    ],
    conclusion: [
      { step: 1, function: "Reiterate Key Areas", template: "In conclusion, it is clear that the reasons for... and the effects on... are crucial aspects of this issue." },
      { step: 2, function: "Restate Thesis", template: "Even though the issue has clear benefits/drawbacks, this confirms that the trend is primarily caused by... and leads to..." },
      { step: 3, function: "Final Comment", template: "Ultimately, it is essential that the long-term consequences of... are monitored closely to maintain..." }
    ]
  }
};

export const TOPICS: Topic[] = [
  // Opinion
  { 
    id: 1, 
    category: CategoryType.OPINION, 
    title: "AI & Employment", 
    question: "The rapid development of artificial intelligence (AI) and automation is a positive trend that will improve human lives. To what extent do you agree or disagree?",
    vocabulary: {
      intro: ["unprecedented advancements", "technological displacement", "optimize productivity"],
      conclusion: ["undeniable benefits", "human capital", "long-term prosperity"]
    }
  },
  { 
    id: 2, 
    category: CategoryType.OPINION, 
    title: "Traditional Skills", 
    question: "Children should be taught practical skills, such as cooking and mending clothes, in school. Do you agree or disagree?",
    vocabulary: {
      intro: ["holistic education", "life skills acquisition", "curriculum enhancement"],
      conclusion: ["foundational competence", "self-reliance", "well-rounded individuals"]
    }
  },
  { 
    id: 3, 
    category: CategoryType.OPINION, 
    title: "Government Spending", 
    question: "Government spending on arts and culture should be reduced, and more money should be spent on education and healthcare. To what extent do you agree or disagree?",
    vocabulary: {
      intro: ["fiscal allocation", "cultural preservation", "societal well-being"],
      conclusion: ["budgetary priorities", "intangible value", "resource redistribution"]
    }
  },
  { 
    id: 4, 
    category: CategoryType.OPINION, 
    title: "Travel & Culture", 
    question: "International travel is having a negative effect on local cultures and environments. Do you agree or disagree?",
    vocabulary: {
      intro: ["cultural erosion", "ecological footprint", "unregulated tourism"],
      conclusion: ["sustainable practices", "preserve authenticity", "mitigate adverse effects"]
    }
  },
  
  // Discussion
  { 
    id: 5, 
    category: CategoryType.DISCUSSION, 
    title: "Education Focus", 
    question: "Some people believe that schools should focus on academic subjects, while others think they should focus on practical life skills. Discuss both these views and give your own opinion.",
    vocabulary: {
      intro: ["academic prowess", "vocational training", "pedagogical debate"],
      conclusion: ["intellectual stimulation", "employability prospects", "balanced approach"]
    }
  },
  { 
    id: 6, 
    category: CategoryType.DISCUSSION, 
    title: "Crime & Punishment", 
    question: "Some people think that the main purpose of prisons is to punish the criminal, while others believe it is to reform them. Discuss both these views and give your own opinion.",
    vocabulary: {
      intro: ["penal system", "retribution", "rehabilitation"],
      conclusion: ["recidivism rates", "societal stability", "correctional facilities"]
    }
  },
  { 
    id: 7, 
    category: CategoryType.DISCUSSION, 
    title: "Urban Living", 
    question: "Some people prefer to live in large cities, while others believe that life in a small town or the countryside is better. Discuss both these views and give your own opinion.",
    vocabulary: {
      intro: ["population density", "economic dynamism", "close-knit community"],
      conclusion: ["infrastructure strain", "sense of belonging", "quality of life"]
    }
  },
  { 
    id: 8, 
    category: CategoryType.DISCUSSION, 
    title: "Environment Protection", 
    question: "Some people believe that international cooperation is the only way to protect the environment, while others believe that it is the responsibility of individual countries. Discuss both these views and give your own opinion.",
    vocabulary: {
      intro: ["ecological degradation", "transboundary pollution", "collective responsibility"],
      conclusion: ["international conventions", "sovereign states", "environmental stewardship"]
    }
  },

  // Advantages / Disadvantages
  { 
    id: 9, 
    category: CategoryType.ADVANTAGE_DISADVANTAGE, 
    title: "Working from Home", 
    question: "Many companies now allow employees to work from home. Do the advantages of this outweigh the disadvantages?",
    vocabulary: {
      intro: ["flexible work arrangement", "employee autonomy", "work-life integration"],
      conclusion: ["operational efficiency", "social isolation", "optimal performance"]
    }
  },
  { 
    id: 10, 
    category: CategoryType.ADVANTAGE_DISADVANTAGE, 
    title: "GM Foods", 
    question: "The development of genetically modified (GM) foods has many pros and cons. Discuss the advantages and disadvantages.",
    vocabulary: {
      intro: ["food security", "crop yield enhancement", "potential health risks"],
      conclusion: ["nutritional value", "ethical implications", "stringent regulation"]
    }
  },
  { 
    id: 11, 
    category: CategoryType.ADVANTAGE_DISADVANTAGE, 
    title: "Mass Tourism", 
    question: "Mass tourism has become a major industry in many parts of the world. Discuss the advantages and disadvantages of this development.",
    vocabulary: {
      intro: ["economic stimulus", "infrastructural development", "environmental damage"],
      conclusion: ["revenue generation", "cultural integrity", "responsible travel"]
    }
  },
  { 
    id: 12, 
    category: CategoryType.ADVANTAGE_DISADVANTAGE, 
    title: "Online Shopping", 
    question: "The growth of online shopping has had an impact on society. Do the advantages of online shopping outweigh the disadvantages?",
    vocabulary: {
      intro: ["unprecedented convenience", "market accessibility", "consumer autonomy"],
      conclusion: ["retail landscape", "impulsive consumption", "streamlined efficiency"]
    }
  },

  // Problem / Solution
  { 
    id: 13, 
    category: CategoryType.PROBLEM_SOLUTION, 
    title: "Urban Traffic", 
    question: "Traffic congestion in major cities is a growing problem. What are the causes, and what measures can be taken to solve this?",
    vocabulary: {
      intro: ["traffic congestion", "inadequate infrastructure", "sustainable mobility"],
      conclusion: ["urban planning", "public transport subsidy", "alleviate pressure"]
    }
  },
  { 
    id: 14, 
    category: CategoryType.PROBLEM_SOLUTION, 
    title: "Childhood Obesity", 
    question: "Childhood obesity rates are increasing globally. What are the causes of this problem, and what solutions do you suggest?",
    vocabulary: {
      intro: ["health crisis", "sedentary lifestyle", "dietary habits"],
      conclusion: ["preventative measures", "nutritional education", "long-term health outcomes"]
    }
  },
  { 
    id: 15, 
    category: CategoryType.PROBLEM_SOLUTION, 
    title: "Water Scarcity", 
    question: "In many parts of the world, there is a serious lack of clean water. What are the main causes of this, and what solutions can be offered?",
    vocabulary: {
      intro: ["depletion of reserves", "unsustainable consumption", "global challenge"],
      conclusion: ["desalination technology", "water rationing", "resource management"]
    }
  },
  { 
    id: 16, 
    category: CategoryType.PROBLEM_SOLUTION, 
    title: "Stress in Workplace", 
    question: "Many employees suffer from stress in the modern workplace. What are the causes of this, and how can it be alleviated?",
    vocabulary: {
      intro: ["corporate culture", "excessive workload", "burnout syndrome"],
      conclusion: ["wellness programs", "employee retention", "mitigate adverse effects"]
    }
  },

  // Double Question
  { 
    id: 17, 
    category: CategoryType.DOUBLE_QUESTION, 
    title: "Globalization", 
    question: "Nowadays, people are travelling and communicating across the world more than ever before. Why is this happening, and is this a positive or negative development?",
    vocabulary: {
      intro: ["interconnectedness", "diminished barriers", "cultural homogenization"],
      conclusion: ["global mobility", "economic integration", "national identity"]
    }
  },
  { 
    id: 18, 
    category: CategoryType.DOUBLE_QUESTION, 
    title: "University Fees", 
    question: "Many students have to pay for their university education. What are the advantages of this system, and what are the disadvantages?",
    vocabulary: {
      intro: ["financial burden", "equal opportunity", "educational investment"],
      conclusion: ["merit-based scholarships", "socioeconomic backgrounds", "accessibility to education"]
    }
  },
  { 
    id: 19, 
    category: CategoryType.DOUBLE_QUESTION, 
    title: "Consumerism", 
    question: "People are buying more goods than ever before. Why is this the case, and is this a positive or negative development for society?",
    vocabulary: {
      intro: ["material acquisition", "disposable income", "societal gratification"],
      conclusion: ["environmental degradation", "sustainable consumption", "materialistic values"]
    }
  },
  { 
    id: 20, 
    category: CategoryType.DOUBLE_QUESTION, 
    title: "Art & Technology", 
    question: "More people are engaging with art and music through digital media rather than attending live performances. Why is this the case, and what effect does it have on the traditional arts?",
    vocabulary: {
      intro: ["digital consumption", "dissemination of art", "traditional artistic formats"],
      conclusion: ["artistic evolution", "financial viability", "cultural heritage"]
    }
  }
];