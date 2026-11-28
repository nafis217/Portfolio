export interface ResearchMetric {
  label: string;
  value: string;
  /** Short context shown under the number. */
  note?: string;
}

export interface ResearchStep {
  title: string;
  description: string;
}

export interface ResearchProject {
  title: string;
  period: string;
  context: string;
  frameworkName: string;
  description: string;
  /** What the headline numbers were measured on. */
  resultsContext: string;
  metrics: ResearchMetric[];
  steps: ResearchStep[];
  methods: string[];
  tools: string[];
  /** Optional links; shown only when set. */
  links?: {
    paper?: string;
    thesis?: string;
    repo?: string;
  };
}

export const RESEARCH_DATA: ResearchProject = {
  title: "Missing Data Handling with Multiple Imputation Technique",
  period: "July 2024 – May 2025",
  context: "Final-year B.Tech research · NIT Rourkela",
  frameworkName: "SICE: a hybrid imputation framework extending MICE",
  description: "Research on improving how missing values are handled, with a focus on healthcare data, using machine-learning and deep-learning approaches. I designed and implemented SICE, a hybrid framework that extends Multivariate Imputation by Chained Equations (MICE), and evaluated imputation techniques through data analysis and predictive modeling.",
  resultsContext: "Reported SICE results on mixed-type datasets",
  metrics: [
    { label: "RMSE", value: "0.73", note: "Imputation error, lower is better" },
    { label: "Precision", value: "0.95", note: "Higher is better" },
    { label: "Specificity", value: "0.95", note: "Higher is better" },
  ],
  steps: [
    { title: "Create gaps", description: "Remove 10% of values at random from a body-measurement dataset (252 records, 15 variables)." },
    { title: "Impute", description: "Fill the gaps using a range of statistical, machine-learning and deep-learning methods." },
    { title: "Model", description: "Train regression and classification models on each imputed dataset." },
    { title: "Compare", description: "Score every method on prediction error and accuracy." },
  ],
  methods: ["Mean", "Median", "Mode", "KNN", "MICE", "Random sample", "Interpolation", "Autoencoder"],
  tools: ["Python", "pandas", "NumPy", "scikit-learn", "miceforest", "TensorFlow", "Matplotlib", "seaborn"],
  links: {
    // paper: "https://...",
    // thesis: "https://...",
    // repo: "https://github.com/nafis217/...",
  },
};
