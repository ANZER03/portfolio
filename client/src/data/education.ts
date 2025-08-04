export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  achievements?: string[];
}

export const educationTimeline: EducationItem[] = [
  {
    id: 'enset',
    degree: 'Master of University Specialized in Computer Engineering',
    specialization: 'Big Data & Cloud Computing',
    institution: 'ENSET',
    location: 'Mohammedia',
    period: '2024-2026',
    description: 'Specializing in advanced big data technologies, cloud infrastructure, and enterprise data solutions.',
    achievements: [
      'Developed a distributed data processing system using Apache Spark and Hadoop',
      'Implemented a real-time analytics dashboard for monitoring cloud resources',
      'Researched and published a paper on efficient data storage techniques for large-scale applications'
    ]
  },
  {
    id: 'ensa',
    degree: 'University Degree in Decision Engineering & Big Data',
    institution: 'ENSA',
    location: 'Kenitra',
    period: '2023-2024',
    description: 'Focused on decision support systems, data analytics, and business intelligence applications.',
    achievements: [
      'Developed a predictive analytics model for business forecasting with 92% accuracy',
      'Created a comprehensive dashboard for visualizing complex business metrics',
      'Participated in a national data science competition, securing 2nd place'
    ]
  },
  {
    id: 'est',
    degree: 'University Technology Diploma in Computer Engineering',
    institution: 'EST',
    location: 'Fez',
    period: '2021-2023',
    description: 'Studied core computer science fundamentals, software development, and system architecture.',
    achievements: [
      'Developed a full-stack web application for student project management',
      'Implemented a mobile app for campus navigation using React Native',
      'Contributed to an open-source library for data visualization'
    ]
  },
  {
    id: 'alwahda',
    degree: 'Bachelor of Physical Sciences',
    institution: 'Lycée Al Wahda',
    location: 'Oued Amlil',
    period: '2020-2021',
    description: 'Strong foundation in mathematics, physics, and scientific methodology.',
    achievements: [
      'Graduated with honors, ranking in the top 5% of the class',
      'Led a team project on renewable energy solutions, winning the school science fair',
      'Participated in the National Mathematics Olympiad'
    ]
  }
];
