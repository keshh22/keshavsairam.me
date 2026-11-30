// Skill groups for the Skills section, in display order (mirrors the resume).

export type Skill = { name: string; aliases?: string[] };

export const skillGroups: { group: string; skills: Skill[] }[] = [
  {
    group: 'ML & GenAI',
    skills: [
      { name: 'PyTorch' }, { name: 'TensorFlow' }, { name: 'Keras' }, { name: 'scikit-learn' }, { name: 'OpenCV' },
      { name: 'NLTK' }, { name: 'LangChain' }, { name: 'Azure OpenAI' }, { name: 'RAG' },
    ],
  },
  {
    group: 'AWS',
    skills: [
      { name: 'Bedrock' }, { name: 'Lambda' }, { name: 'API Gateway' }, { name: 'Step Functions' }, { name: 'DynamoDB' },
      { name: 'S3' }, { name: 'Neptune' }, { name: 'OpenSearch' }, { name: 'IAM' }, { name: 'CloudWatch' }, { name: 'Systems Manager' },
    ],
  },
  {
    group: 'Languages',
    skills: [{ name: 'Python' }, { name: 'C' }, { name: 'C++' }, { name: 'Java' }, { name: 'SQL' }, { name: 'JavaScript' }, { name: 'HTML / CSS' }],
  },
  {
    group: 'Tools & data',
    skills: [
      { name: 'FastAPI' }, { name: 'Streamlit' }, { name: 'Git' }, { name: 'Power BI' }, { name: 'Tableau' }, { name: 'Vercel' },
      { name: 'pandas' }, { name: 'NumPy' }, { name: 'SciPy' }, { name: 'Matplotlib' }, { name: 'Seaborn' },
    ],
  },
];
