export interface ProjectItem {
  id: string;
  title: string;
  categories: string[];
  tagColors: string[];
  accentBg: string;
  technologies: string[];
  description: string;
  achievements: string[];
  linkUrl: string;
  linkLabel: string;
  visualType: 'mask-rcnn' | 'bert-intent' | 'interview-ai';
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ToolGroup {
  label: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  isCurrent?: boolean;
  badgeLabel: string;
  description: string;
  sections?: {
    title: string;
    bullets: string[];
  }[];
  bullets?: string[];
}

export const PROFILE = {
  name: 'SUBHASH VANAPALLI',
  displayName: 'Subhash Vanapalli',
  role: 'AI/ML Engineer & Full-Stack Developer',
  location: 'Visakhapatnam, India',
  email: 'subhashvanapalli1@gmail.com',
  phone: '+91-8074216039',
  phoneHref: 'tel:+918074216039',
  linkedin: 'https://linkedin.com/in/subhash-vanapalli',
  github: 'https://github.com/VSubhash1',
  resumeUrl: './Subhash_Vanapalli_Resume.pdf',
  availability: 'Open to opportunities',
};

export const TICKER_SKILLS: string[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Development',
  'Cloud Infrastructure',
  'Python',
  'Java',
  'AWS',
  'PyTorch',
  'Hugging Face',
  'React',
  'FastAPI',
  'Generative AI',
  'System Design',
  'Software Engineering',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pedestrian-mask-rcnn',
    title: 'Pedestrian Instance Segmentation using Mask R-CNN',
    categories: ['Computer Vision', 'Deep Learning'],
    tagColors: ['#b9a5f5', '#f3b0da'],
    accentBg: '#b9a5f5',
    technologies: ['Python', 'PyTorch', 'OpenCV', 'COCO', 'PennFudanPed'],
    description:
      'Designed and trained a Mask R-CNN model on the PennFudanPed dataset for pedestrian detection and instance-level segmentation.',
    achievements: [
      'Achieved 85% mean Intersection over Union (mIoU).',
      'Optimized bounding-box regression and mask prediction heads.',
      'Reduced false-positive detections by 18% through custom anchor tuning and NMS threshold adjustments.',
      'Containerized the training pipeline using Docker.',
      'Achieved approximately 12 frames per second for GPU inference.',
    ],
    linkUrl: 'https://github.com/VSubhash1',
    linkLabel: 'View on GitHub',
    visualType: 'mask-rcnn',
  },
  {
    id: 'bert-intent-classification',
    title: 'Intent Classification System using BERT Fine-Tuning',
    categories: ['Natural Language Processing', 'Machine Learning'],
    tagColors: ['#9dbbfa', '#f6cf57'],
    accentBg: '#9dbbfa',
    technologies: ['Python', 'Hugging Face', 'PyTorch', 'Banking77', 'CLINC150', 'FastAPI'],
    description:
      'Fine-tuned a BERT-base-uncased transformer model for intent classification using Banking77 and CLINC150 datasets.',
    achievements: [
      '93.4% classification accuracy on the test set.',
      'Worked with 77 intent classes and more than 13,000 Banking77 samples.',
      'Implemented FastAPI inference with batch prediction support.',
      'Reduced average latency to under 120 ms per request.',
      'Used learning-rate warm-up scheduling and gradient clipping.',
      'Evaluated robustness through confusion matrices and per-class F1 scores.',
    ],
    linkUrl: 'https://github.com/VSubhash1',
    linkLabel: 'View on GitHub',
    visualType: 'bert-intent',
  },
  {
    id: 'ai-interview-companion',
    title: 'AI-Assisted Technical Interview Companion',
    categories: ['Generative AI', 'Full-Stack Development'],
    tagColors: ['#9ad8c8', '#f5a07e'],
    accentBg: '#9ad8c8',
    technologies: ['TypeScript', 'Python', 'Supabase', 'FastAPI', 'Next.js', 'Hugging Face', 'Docker'],
    description:
      'Developed an AI-powered interview assessment platform that evaluates candidates using assignment scores, skill ratings, question-and-answer ratings, notes and interview transcripts.',
    achievements: [
      'Generates structured interview reports.',
      'Produces confidence scores.',
      'Supports Hire, Borderline and No Hire recommendations.',
      'Provides strengths, weaknesses and performance insights.',
      'Deployed using Hugging Face Spaces and Docker.',
    ],
    linkUrl: 'https://github.com/VSubhash1',
    linkLabel: 'View on GitHub',
    visualType: 'interview-ai',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: 'Capability 01',
    title: 'AI & Machine Learning',
    description:
      'Developing and evaluating machine learning models, working with transformer architectures, computer vision and NLP applications.',
    skills: [
      'PyTorch',
      'Hugging Face Transformers',
      'BERT',
      'Mask R-CNN',
      'Scikit-learn',
      'OpenCV',
      'YOLO',
      'NumPy',
      'Pandas',
    ],
  },
  {
    number: 'Capability 02',
    title: 'Cloud & Infrastructure',
    description:
      'Working with cloud infrastructure, deployment workflows, containerization and core networking concepts.',
    skills: ['AWS', 'EC2', 'S3', 'Lambda', 'IAM', 'VPC', 'Docker', 'Linux', 'REST APIs'],
  },
  {
    number: 'Capability 03',
    title: 'Full-Stack Development',
    description:
      'Building web applications, backend services and data-driven applications using modern development technologies.',
    skills: ['Python', 'Java', 'JavaScript', 'React', 'Node.js', 'FastAPI', 'HTML5', 'CSS3', 'MongoDB', 'SQL'],
  },
  {
    number: 'Capability 04',
    title: 'Generative AI & Intelligent Systems',
    description:
      'Exploring LLM-powered applications, prompt engineering and agent-based workflows.',
    skills: [
      'OpenAI',
      'Gemini',
      'Claude',
      'LangGraph',
      'CrewAI',
      'Hugging Face Hub',
      'Antigravity',
      'Prompt Engineering',
      'AI Agents',
    ],
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    label: 'Developer tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Docker', 'JMeter', 'Vercel', 'Netlify'],
  },
  {
    label: 'Cloud',
    items: ['AWS', 'EC2', 'S3', 'Lambda', 'IAM', 'VPC'],
  },
  {
    label: 'AI',
    items: ['OpenAI', 'Gemini', 'Claude', 'Hugging Face', 'LangGraph', 'CrewAI', 'Antigravity'],
  },
  {
    label: 'ServiceNow',
    items: ['System Administration', 'Application Development', 'Workflow Automation', 'Scripting', 'AI Agents'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Coriolis Technologies',
    role: 'AI/ML Intern (Remote)',
    duration: 'August 2026 – Present',
    isCurrent: true,
    badgeLabel: 'Current',
    description:
      'Working under a mentor-mentee internship structure on two education-focused platforms, contributing to feature development, testing and iteration under senior mentor guidance.',
    sections: [
      {
        title: 'Activity Milestones Platform',
        bullets: [
          'Built and refined features for tracking learner progress and milestone completion.',
          'Supported structured mentor-mentee review cycles.',
        ],
      },
      {
        title: 'Aienstein Platform',
        bullets: [
          'Contributed to an AI-driven educational platform.',
          'Applied machine learning and prompt engineering techniques to support personalized learning and mentee skill assessment.',
        ],
      },
    ],
  },
  {
    company: 'AICTE – Edu Skills (AWS Academy)',
    role: 'AWS Cloud & ML Intern (Remote)',
    duration: 'April 2025 – June 2025',
    badgeLabel: 'Remote',
    description:
      'Completed structured AWS Cloud Practitioner and Machine Learning Foundations learning paths.',
    bullets: [
      'Studied EC2, S3, RDS, Lambda and IAM.',
      'Learned AWS global infrastructure and pricing models.',
      'Worked through SageMaker pipelines, data preprocessing and ML evaluation concepts.',
      'Earned AWS Cloud Practitioner certification.',
    ],
  },
  {
    company: 'Teach Nook',
    role: 'AI/ML Intern (Remote)',
    duration: 'May 2024',
    badgeLabel: 'Remote',
    description:
      'Developed supervised machine learning models for tabular data classification using Python, Pandas and Scikit-learn.',
    bullets: [
      'Feature engineering.',
      'Cross-validation.',
      'Hyperparameter tuning.',
      'Precision, recall and F1-score evaluation.',
      'ROC curve analysis.',
      'Technical documentation and mentor presentations.',
    ],
  },
];

export const AWARDS = [
  {
    title: '2nd Runner-Up — NIT Tadepalligudem Hackdemia Hackathon',
    date: 'January 2025',
    description:
      'Built an AI-powered solution competing against 200+ teams from national engineering institutions.',
  },
  {
    title: '2nd Runner-Up — BITS Pilani AI Hackathon',
    date: 'March 2023',
    description:
      'Developed and presented a machine learning solution evaluated by industry judges on accuracy, scalability and real-world applicability.',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Gandhi Institute of Technology and Management (GITAM), Visakhapatnam',
    period: '2022 – Present',
    score: 'CGPA: 8.00 / 10.0',
  },
  {
    degree: 'Senior Secondary — Class XII',
    institution: 'Sri Chaitanya Raman Bhavan, Visakhapatnam',
    period: '2020 – 2022',
    score: '90.9%',
  },
  {
    degree: 'Secondary — Class X',
    institution: 'Sri Chaitanya Techno School, Visakhapatnam',
    period: '2020',
    score: '89.8%',
  },
];

export const CERTIFICATIONS = [
  'AWS Certified Cloud Practitioner — Amazon Web Services',
  'AWS Machine Learning Foundations — AWS Academy / AICTE Edu Skills',
  'Certified System Administrator (CSA) — ServiceNow',
  'Certified Application Developer (CAD) — ServiceNow',
  'Software Testing — NPTEL, IIT, January 2025',
];

export const PUBLICATION = {
  title:
    'An Intelligent Big Data Architecture for Real-Time Drift Detection, Explainable Analysis, and Automated Adaptation Model',
  venue: 'IIP Series, 2026',
  doi: 'https://www.doi.org/10.58532/nbennurNGBDB2P3C1',
};

export const RESPONSIBILITIES = [
  {
    role: 'HR Assistant Volunteer — Job Mela',
    date: '2025',
    description:
      'Coordinated candidate registration, scheduling logistics and communication between recruiters and applicants.',
  },
  {
    role: 'Hospitality Volunteer — Shore Fest',
    date: 'February 2023',
    description:
      "Managed event logistics and guest coordination for GITAM's annual cultural festival, supporting an event with 2,000+ attendees.",
  },
];
