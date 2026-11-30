export type Benchmark = { model: string; group: 'Ours' | 'Prior work'; accuracy: number; f1: number; auc: number | null };

export type Paper = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string; // shown on the card, e.g. "IEEE RCSM 2025"
  myRole: 'Primary author' | 'Co-author';
  publisher: string;
  date: string; // "YYYY-MM"
  year: number;
  url: string;
  summary: string;
  badge?: string;
  project?: string;
  keyResults?: { value: string; label: string }[];
  benchmark?: Benchmark[];
};

export const publications: Paper[] = [
  {
    id: 'ieee-routing',
    title: 'LangChain Orchestrated Ecosystem for Token-Aware LLM Routing, Hybrid Semantic Retrieval and Explainable Conversational Automation with Dynamic Data Handling',
    authors: ['Hanumanth Sastry Sistla', 'Bahubali Shiragapur', 'Vinay R', 'Keshav Sairam', 'Akshath Vijay Kumar', 'Karan A'],
    venue: '2025 IEEE 1st International Conference on Recent Trends in Computing and Smart Mobility (RCSM)',
    venueShort: 'IEEE RCSM 2025',
    myRole: 'Co-author',
    publisher: 'IEEE Xplore',
    date: '2025-12',
    year: 2025,
    url: 'https://ieeexplore.ieee.org/abstract/document/11507246',
    summary: 'A FastAPI + LangChain framework that routes each query by the token size of its retrieved context: lightweight LLMs such as Llama 3 for short contexts, heavier models for long ones. Combined with hybrid semantic retrieval and RPA-style workflows for institutional information management.',
    badge: 'The research behind CampusIQ',
    project: 'campusiq',
    keyResults: [
      { value: 'Token-aware', label: 'LLM routing' },
      { value: 'Hybrid', label: 'semantic retrieval' },
    ],
  },
  {
    id: 'springer-exoplanet',
    title: 'Potential Exoplanet Detection Using Feature Selection, Multilayer Perceptron, and Supervised Machine Learning',
    authors: ['Keshav Sairam', 'Monika Agarwal', 'Aparajita Sinha', 'K. Pradeep'],
    venue: 'Communication and Intelligent Systems (ICCIS 2023), pp. 387–401',
    venueShort: 'Springer · ICCIS 2023',
    myRole: 'Primary author',
    publisher: 'Springer Nature',
    date: '2024-05',
    year: 2024,
    url: 'https://link.springer.com/chapter/10.1007/978-981-97-2079-8_29',
    summary: 'Cut NASA Kepler data from 49 features to 8 with quasi-constant filtering, mutual information, correlation pruning and forward selection, then benchmarked six models against a published pipeline.',
    badge: 'Primary author',
    project: 'exoplanet-detection',
    keyResults: [
      { value: '98.99%', label: 'accuracy (Random Forest)' },
      { value: '0.992', label: 'ROC AUC' },
      { value: '49 → 8', label: 'features' },
    ],
    // Table 6.1 of the paper. "Prior work" = Sturrock et al. 2019.
    benchmark: [
      { model: 'Random Forest', group: 'Ours', accuracy: 0.9899, f1: 0.99, auc: 0.992 },
      { model: 'XGBoost', group: 'Ours', accuracy: 0.9891, f1: 0.99, auc: null },
      { model: 'Logistic Regression', group: 'Ours', accuracy: 0.987, f1: 0.99, auc: 0.978 },
      { model: 'Naive Bayes', group: 'Ours', accuracy: 0.9849, f1: 0.98, auc: 0.857 },
      { model: 'Decision Tree', group: 'Ours', accuracy: 0.9824, f1: 0.98, auc: 0.942 },
      { model: 'MLP', group: 'Ours', accuracy: 0.9749, f1: 0.97, auc: null },
      { model: 'Random Forest', group: 'Prior work', accuracy: 0.9896, f1: 0.9837, auc: 0.985 },
      { model: 'SVM', group: 'Prior work', accuracy: 0.9681, f1: 0.9515, auc: 0.9694 },
      { model: 'KNN', group: 'Prior work', accuracy: 0.9371, f1: 0.9085, auc: 0.9458 },
    ],
  },
];
