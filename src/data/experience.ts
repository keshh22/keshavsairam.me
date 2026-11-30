export type Role = {
  id: string;
  company: string;
  title: string;
  start: string; // "YYYY-MM"
  end: string | null; // null = present
  summary: string;
  progression?: string[]; // titles held at this company, oldest first
  points: string[];
  impact?: { value: string; label: string }[];
  stack: string[];
  project?: string; // related /work/<slug>/
};

export const experience: Role[] = [
  {
    id: 'emplay',
    company: 'Emplay Inc.',
    title: 'Data Science Team Lead',
    start: '2025-02',
    end: null,
    progression: ['Data Science Intern', 'Associate Data Scientist', 'Data Science Team Lead'],
    summary: 'Generative AI on AWS for enterprise, education and onboarding clients.',
    points: [
      'Joined as a Data Science Intern and was promoted to Associate Data Scientist, then to Team Lead.',
      'Lead development of a GenAI assistant for 5,000+ Cisco Solutions Engineers, hosted entirely on AWS (Lambda, API Gateway, Bedrock, Step Functions, DynamoDB, S3, Neptune, IAM, CloudWatch, Systems Manager).',
      'Built graph-based retrieval on Amazon Neptune with LangChain so LLM answers are grounded in connected data, and used OpenSearch to personalize the assistant for each user.',
      'Deliver AI automation projects for clients in education / tutoring and employee onboarding.',
    ],
    stack: ['Python', 'AWS Bedrock', 'Lambda', 'Step Functions', 'Amazon Neptune', 'OpenSearch', 'LangChain', 'DynamoDB'],
  },
  {
    id: 'trelleborg',
    company: 'Trelleborg Group',
    title: 'Data Science Intern',
    start: '2024-08',
    end: '2025-01',
    summary: 'LLM tools for factory operations.',
    points: [
      'Deployed a natural-language-to-SQL assistant (Azure OpenAI, Streamlit) used by 350+ factory workers to ask about machine metrics, KPIs and routine operational questions.',
      'Designed the architecture so answers come back within 3 seconds on minimal compute.',
    ],
    stack: ['Python', 'Azure OpenAI', 'Streamlit', 'SQL', 'LLMs'],
  },
  {
    id: 'wimera',
    company: 'Wimera Systems',
    title: 'Data Analyst Intern',
    start: '2024-07',
    end: '2024-08',
    summary: 'Predictive analytics for automotive manufacturing.',
    points: [
      'Built a proof of concept for Hyundai Motors that projected CNC tool wear and breakdowns (Python, Power BI, Tableau).',
      'The Hyundai team used these projections to catch anomalies, which sped up the process and reduced production risk.',
    ],
    stack: ['Python', 'Power BI', 'Tableau', 'Data analysis'],
    project: 'cnc-tool-wear',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtMonth = (ym: string | null) => {
  if (!ym) return 'Present';
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
