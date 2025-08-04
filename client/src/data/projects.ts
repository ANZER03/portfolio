export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  challenges: string;
  technologies: string[];
  tags: string[];
  imageUrl: string;
  githubLink?: string;
  demoLink?: string;
  category: 'data' | 'web' | 'automation' | 'ai';
}

export const projects: Project[] = [
  {
    id: 'datatalk',
    title: 'DataTalk',
    shortDescription: 'Web application that enables natural language queries for database interaction, built with Streamlit & LangChain.',
    fullDescription: 'A powerful application that allows users to interact with databases using natural language. The app translates plain English queries into SQL, making database querying accessible to non-technical users. It leverages LangChain for natural language processing and integrates with Google Generative AI API for enhanced capabilities.',
    challenges: 'The main challenge was implementing accurate translation from natural language to SQL queries across various database types. I solved this by creating a context-aware prompt system that includes database schema information and optimizes query generation.',
    technologies: ['Streamlit', 'LangChain', 'Google Generative AI', 'SQL', 'Python'],
    tags: ['NLP', 'Database', 'AI'],
    imageUrl: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?ixlib=rb-1.2.1&auto=format&fit=crop&w=1170&q=80',
    githubLink: 'https://github.com',
    category: 'data'
  },
  {
    id: 'business-scraper',
    title: 'Business Scraper',
    shortDescription: 'Python application that extracts business data from Google Maps and exports to Google Sheets automatically.',
    fullDescription: 'A web scraping tool that automates the process of gathering business intelligence from Google Maps. Features include location-based searching, data cleaning, and direct integration with Google Sheets. This tool helps businesses find potential clients and analyze market distribution efficiently.',
    challenges: 'Dealing with Google Maps dynamic content loading and avoiding detection as a bot were major challenges. I implemented custom scrolling mechanisms and random delays between requests to mimic human behavior.',
    technologies: ['Python', 'Streamlit', 'Selenium', 'Google Sheets API', 'BeautifulSoup'],
    tags: ['Automation', 'Web Scraping', 'Data Collection'],
    imageUrl: 'https://cdn.pixabay.com/photo/2024/12/28/05/28/sydney-9295243_960_720.jpg',
    githubLink: 'https://github.com',
    category: 'automation'
  },
  {
    id: 'recruitment-robot',
    title: 'Recruitment Robot',
    shortDescription: 'Java Swing application that automates job searching, application tracking, and email communications.',
    fullDescription: 'A desktop application that streamlines the job search process by automatically scanning job boards, filtering opportunities based on user preferences, and facilitating application submissions. It includes resume tracking, automated follow-ups, and interview scheduling features.',
    challenges: 'Integrating with multiple job platforms with different structures required developing a flexible scraping engine. Additionally, implementing natural email composition that doesn\'t appear automated was solved using templates with random variations.',
    technologies: ['Java Swing', 'Jsoup', 'JavaMail', 'SQLite'],
    tags: ['Java', 'Automation', 'Desktop Application'],
    imageUrl: 'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?ixlib=rb-1.2.1&auto=format&fit=crop&w=1170&q=80',
    githubLink: 'https://github.com',
    category: 'automation'
  },
  {
    id: 'network-pathfinding',
    title: 'Network Pathfinding Automation',
    shortDescription: 'Java-based application optimizing network path search using advanced algorithms.',
    fullDescription: 'This application finds optimal routing paths in computer networks, considering factors like bandwidth, latency, and network congestion. It implements multiple pathfinding algorithms including Dijkstra, A*, and custom heuristic methods to determine the most efficient route for data packets.',
    challenges: 'Balancing algorithm efficiency with accuracy was challenging in large network topologies. I implemented a multi-level caching system and parallel processing to improve performance while maintaining accuracy.',
    technologies: ['Java', 'JavaFX', 'Graph Algorithms', 'Network Protocols'],
    tags: ['Networking', 'Algorithms', 'Optimization'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1374&q=80',
    githubLink: 'https://github.com',
    category: 'data'
  },
  {
    id: 'stock-management',
    title: 'Stock Management Web App',
    shortDescription: 'Full-stack inventory management system developed during an internship at Allianz.',
    fullDescription: 'A comprehensive inventory management system that tracks stock levels, processes orders, and generates analytical reports. Features real-time updates, barcode scanning integration, and predictive stock forecasting to optimize inventory levels and reduce costs.',
    challenges: 'Implementing real-time synchronization across multiple warehouse locations required designing an efficient database structure and optimizing API endpoints for minimal latency.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
    tags: ['Web Development', 'Full Stack', 'Enterprise'],
    imageUrl: 'https://images.unsplash.com/photo-1578496479763-c21c718af028?ixlib=rb-1.2.1&auto=format&fit=crop&w=1170&q=80',
    githubLink: 'https://github.com',
    category: 'web'
  },
  {
    id: 'ai-workflow-automation',
    title: 'AI Workflow Automation',
    shortDescription: 'Intelligent system that automates repetitive tasks using AI agents and custom workflows.',
    fullDescription: 'This project combines CrewAI and AutoGen frameworks to create autonomous workflow automation. It can handle data processing, report generation, and decision-making tasks with minimal human intervention. The system learns from user behavior patterns to continuously improve its automation capabilities.',
    challenges: 'Creating reliable communication between different AI agents while maintaining context across complex workflows was solved by developing a centralized state management system and implementing rollback mechanisms for error recovery.',
    technologies: ['Python', 'CrewAI', 'AutoGen', 'LangChain', 'FastAPI'],
    tags: ['AI', 'Automation', 'Workflow'],
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1172&q=80',
    githubLink: 'https://github.com',
    category: 'ai'
  }
];
