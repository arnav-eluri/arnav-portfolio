import type { PortfolioData } from '@/types'

export const portfolioData: PortfolioData = {
  name: 'Arnav Eluri',
  tagline: 'Building AI systems that feel practical, reliable, and human.',
  bio: 'Undergraduate engineer at REVA University focused on LLM applications, autonomous systems, multimodal AI, and rapid full-stack development. I enjoy transforming ambitious ideas into production-ready software with strong systems thinking and product execution.',
  hero: {
    headline: 'Hi I am Arnav Eluri',
    subheadline:
      'I design AI-powered workflows, multimodal applications, and full-stack products focused on automation, reliability, and real-world usability.',
    primaryCTA: 'Explore Projects',
    secondaryCTA: 'Contact Me',
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/arnav-eluri',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/arnav-eluri',
      icon: 'linkedin',
    },
    {
      label: 'Resume',
      href: '/Arnav_Eluri.pdf',
      icon: 'download',
    },
  ],
  stats: [
    { value: '5+', label: 'AI/ML Systems Built' },
    { value: '94%', label: 'Precision Security Classifier' },
    { value: '<200ms', label: 'Offline LLM Inference' },
    { value: '9.12', label: 'SGPA' },
  ],
  banner: {
    title: 'From Ideas to Autonomous Systems',
    description:
      'From multimodal AI pipelines to security monitoring agents, my work focuses on combining machine learning with practical software engineering. I enjoy building systems that automate workflows, reduce friction, and scale efficiently.',
  },
  projects: [
    {
      title: 'AidGen',
      subtitle: 'Offline Emergency Response AI',
      description:
        'AI emergency response assistant powered by Mistral 7B designed for offline environments with optimized low-latency inference.',
      highlights: [
        'Offline-first inference architecture',
        'Response latency under 200ms',
        'Safety validation pipeline',
        'Misuse prevention systems',
      ],
      stack: 'Python · Mistral 7B · LLM Orchestration · Validation Pipelines',
      gradient: 'from-purple-600/20 via-blue-600/10 to-transparent',
      icon: 'activity',
    },
    {
      title: 'Meal-4-All',
      subtitle: 'Multimodal Dietary Intelligence System',
      description:
        'An AI-powered dietary analysis platform integrating OCR, reasoning models, and structured validation pipelines.',
      highlights: [
        'OCR + reasoning workflow',
        'Multi-stage hallucination reduction',
        'Supports 15+ dietary constraints',
        'Multimodal AI pipeline',
      ],
      stack: 'Python · OCR · Prompt Engineering · AI Validation',
      gradient: 'from-cyan-600/20 via-blue-600/10 to-transparent',
      icon: 'utensils-crossed',
    },
    {
      title: 'SecuX',
      subtitle: 'Autonomous Security Monitoring Platform',
      description:
        'A multi-agent AI monitoring ecosystem for authentication analysis, anomaly detection, and automated incident reporting.',
      highlights: [
        'Multi-agent orchestration',
        'Automated threat summarization',
        'Authentication workflow monitoring',
        'Network anomaly analysis',
      ],
      stack: 'Python · AI Agents · Security Monitoring · Reporting Systems',
      gradient: 'from-violet-600/20 via-purple-600/10 to-transparent',
      icon: 'shield',
    },
  ],
  experience: [
    {
      company: 'Seconize',
      role: 'Software Engineer Intern',
      period: 'Present',
      description: 'Building agentic AI workflows and automated cybersecurity solutions.',
      projects: [],
    },
    {
      company: 'Uclid IT',
      role: 'Software Engineer Intern',
      period: 'Nov 2024 – Jun 2025',
      description:
        'Worked across AI workflows, full-stack systems, and intelligent automation pipelines in a startup environment.',
      projects: [
        {
          name: 'RaveBase',
          description:
            'Designed and optimized an internal event management platform supporting 25+ concurrent users with improved authentication and faster query handling.',
        },
        {
          name: 'VFEP',
          description:
            'Built ML pipelines using Pandas and scikit-learn across multiple datasets to improve fuel efficiency prediction accuracy.',
        },
        {
          name: 'Pixie',
          description:
            'Developed a full-stack image workflow system using OpenCV for Polaroid-style image capture and organization.',
        },
        {
          name: 'URLSD',
          description:
            'Improved URL classification accuracy using Random Forest algorithms with 94% precision and recall across 15+ security attributes.',
        },
      ],
    },
  ],
  skillCategories: [
    {
      category: 'AI & Intelligent Systems',
      skills: [
        'Prompt Engineering',
        'LLM Workflow Design',
        'Agentic AI Systems',
        'Autonomous Workflows',
        'AI Safety Validation',
        'Multimodal Pipelines',
        'LangChain',
        'CrewAI',
        'ChromaDB',
      ],
    },
    {
      category: 'Development',
      skills: ['React', 'TypeScript', 'Python', 'Java', 'C++', 'REST APIs', 'FastAPI'],
    },
    {
      category: 'ML & Computer Vision',
      skills: ['scikit-learn', 'Pandas', 'OpenCV', 'TensorFlow'],
    },
    {
      category: 'Tooling & Automation',
      skills: [
        'Git & GitHub',
        'n8n',
        'make.com',
        'Notion',
        'Jupyter Notebook',
        'Anaconda',
      ],
    },
  ],
  about: {
    paragraphs: [
      'I enjoy building software at the intersection of AI, systems engineering, and product design. My approach combines rapid experimentation with strong engineering fundamentals to create solutions that are scalable, practical, and intuitive.',
    ],
    explorations: [
      'Autonomous AI systems',
      'Multimodal interfaces',
      'AI workflow orchestration',
      'Reliable inference pipelines',
      'Human-centered AI tooling',
    ],
  },
  education: {
    institution: 'REVA University',
    degree: 'Bachelor of Engineering — Computer Science & Information Technology',
    gpa: '9.12',
    coursework: [
      'Machine Learning',
      'Image Processing',
      'OOP',
      'Full Stack Web Development',
    ],
    involvements: ['Core Team Member — GDGoC REVA University'],
  },
  contact: {
    email: 'arnav.eluri@gmail.com',
    github: 'github.com/arnav-eluri',
    linkedin: 'linkedin.com/in/arnav-eluri',
    portfolio: 'arnavsportfolio.vercel.app',
    cta: 'Start a Conversation',
  },
  posts: [
    {
      title: 'Large Language Model Emotion Classification with GoEmotions Dataset',
      description: 'An exploration of using LLMs to classify human emotions from text. Discovered interesting discrepancies between AI perception and human labelers on "Mixed Messages", and addressed them via prompt engineering strategies.',
      date: 'June 26, 2026',
      readTime: '5 min read',
      category: 'NLP / Prompt Engineering',
      href: 'https://www.linkedin.com/posts/arnav-eluri_artificialintelligence-machinelearning-promptengineering-share-7472320878991745024-OhKd/',
      highlights: [
        'Used LLMs to classify human emotions from text using the GoEmotions dataset',
        'Compared AI perception vs human labelers on "Mixed Messages"',
        'Employed prompt engineering strategies like assigning an Expert persona',
        'Lowered temperature to 0.0 for deterministic responses'
      ],
      stack: 'Prompt Engineering · NLP · Data Science · Gemini API'
    },
    {
      title: 'Can Temperature Make LLMs Hallucinate?',
      description: 'An empirical evaluation across temperatures 0.0 - 1.3 verifying semantic similarity and lexical diversity. Results show temperature affects how a model speaks before affecting what it knows.',
      date: 'May 24, 2026',
      readTime: '6 min read',
      category: 'LLM Research',
      href: 'https://www.linkedin.com/feed/update/urn:li:activity:7464735634646204417/',
      highlights: [
        'Tested temperatures 0.0 to 1.3 across identical models and prompt configurations',
        'Operationalization: Mapped creativity to lexical diversity measurements',
        'Semantic Similarity: Model remained stable and factual despite increased randomness',
        'Conclusion: Temperature alone is not enough to cause strong hallucinations for simple tasks'
      ],
      stack: 'Python · LLM Evaluation · Semantic Similarity'
    },
    {
      title: 'Instantaneous Animal Classification via Transfer Learning',
      description: 'Developed an AI-powered animal classification model based on transfer learning for instantaneous results under 500ms per image.',
      date: 'Apr 18, 2026',
      readTime: '4 min read',
      category: 'Computer Vision',
      href: 'https://github.com/arnav-eluri/ImageClassfication',
      highlights: [
        'MobileNetV2 (3.4M params) vs VGG16 (138M params) cut training time by 85%',
        'Added custom Dense, Dropout, and Softmax layers to minimize overfitting',
        'Achieved instantaneous local inference (<500ms per image)',
        'GitHub project: python-based modular feature extraction'
      ],
      stack: 'Python · TensorFlow · OpenCV'
    },
  ],
}
