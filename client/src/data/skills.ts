export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[] | string[];
  isRated?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: 'Code',
    skills: [
      { name: 'Java', level: 80 },
      { name: 'Python', level: 90 }
    ],
    isRated: true
  },
  {
    id: 'databases',
    title: 'Database Management',
    icon: 'Database',
    skills: [
      'SQL: MySQL, PostgreSQL, Oracle, SQL Server',
      'NoSQL: MongoDB, Cassandra',
      'Query Languages: SQL, PL/SQL'
    ]
  },
  {
    id: 'bi',
    title: 'BI & Analytics',
    icon: 'BarChart',
    skills: [
      'Data Warehouse',
      'ETL: Talend',
      'Data Analysis: Pandas, DuckDB, Matplotlib, Plotly',
      'Data Mining: RapidMiner, Weka'
    ]
  },
  {
    id: 'bigdata',
    title: 'Big Data',
    icon: 'Server',
    skills: [
      'Framework: Hadoop',
      'Processing: Spark',
      'Data Warehouse: The Hive',
      'Streaming: Kafka',
      'Storage: HBase'
    ]
  },
  {
    id: 'ml',
    title: 'ML & AI',
    icon: 'Brain',
    skills: [
      'ML Libraries: Scikit-Learn',
      'LLM Frameworks: LangChain, LlamaIndex, LangGraph',
      'Agent Frameworks: CrewAI, AutoGen'
    ]
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'Code',
    skills: [
      'Frontend: JavaScript, HTML, CSS, Bootstrap, React, Next.js',
      'Backend: PHP, NodeJS, Express.js, Django',
      'Version Control: Git, GitHub'
    ]
  },
  {
    id: 'additional',
    title: 'Additional Expertise',
    icon: 'Plus',
    skills: [
      'Workflow Automation: Make, n8n',
      'Web Scraping: Selenium, BeautifulSoup',
      'Cloud & DevOps: AWS, Docker, Kubernetes'
    ]
  }
];
