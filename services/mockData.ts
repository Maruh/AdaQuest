import { Course, Difficulty, Lesson, User, Badge, LeaderboardEntry } from '../types';

export const MOCK_USER: User = {
  id: 'u1',
  username: 'AdaExplorer',
  email: 'student@adaquest.io',
  role: 'Student',
  xp: 1250,
  level: 5,
  adaBalance: 45.5,
  completedLessonIds: ['l1-1', 'l1-2'],
  badges: ['b1'],
};

export const MOCK_CREATOR: User = {
  id: 'u2',
  username: 'ProfCardano',
  email: 'creator@adaquest.io',
  role: 'Creator',
  xp: 5000,
  level: 20,
  adaBalance: 1250.0,
  walletAddress: 'addr1qx...creator',
  completedLessonIds: [],
  badges: ['b1', 'b2'],
  createdCourseIds: ['c1', 'c2']
};

const BASE_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Blockchain Fundamentals',
    description: 'Understand the core concepts of distributed ledgers, consensus mechanisms, and the history of crypto.',
    thumbnailUrl: 'https://picsum.photos/800/600?grayscale',
    difficulty: Difficulty.Beginner,
    totalXp: 500,
    totalAdaReward: 15,
    lessonsCount: 5,
    category: 'Blockchain',
    authorId: 'u2',
    isPublished: true
  },
  {
    id: 'c2',
    title: 'Web Security Basics',
    description: 'Learn how to secure web applications against common threats like XSS, CSRF, and SQL Injection.',
    thumbnailUrl: 'https://picsum.photos/800/601?grayscale',
    difficulty: Difficulty.Intermediate,
    totalXp: 800,
    totalAdaReward: 25,
    lessonsCount: 8,
    category: 'Security',
    authorId: 'u2',
    isPublished: true
  },
  {
    id: 'c3',
    title: 'Intro to Machine Learning',
    description: 'A primer on neural networks, supervised learning, and how AI models like Gemini work.',
    thumbnailUrl: 'https://picsum.photos/800/602?grayscale',
    difficulty: Difficulty.Advanced,
    totalXp: 1200,
    totalAdaReward: 50,
    lessonsCount: 10,
    category: 'AI',
    authorId: 'u3',
    isPublished: true
  }
];

// Helper to generate many courses
const generateCourses = (count: number): Course[] => {
  const categories: Course['category'][] = ['Blockchain', 'Security', 'AI', 'Development'];
  const difficulties = [Difficulty.Beginner, Difficulty.Intermediate, Difficulty.Advanced];
  const prefixes = ['Mastering', 'Intro to', 'Advanced', 'Deep Dive into', 'Fundamentals of', 'The Future of', 'Practical'];
  const topics = {
    'Blockchain': ['Solidity', 'Cardano', 'Smart Contracts', 'DeFi', 'NFTs', 'Consensus', 'Tokenomics'],
    'Security': ['Pentesting', 'Cryptography', 'Network Defense', 'Zero Trust', 'Ethical Hacking', 'DevSecOps'],
    'AI': ['Neural Networks', 'LLMs', 'Computer Vision', 'NLP', 'TensorFlow', 'PyTorch', 'Data Science'],
    'Development': ['React', 'TypeScript', 'Rust', 'Docker', 'Kubernetes', 'System Design', 'Microservices']
  };

  const courses: Course[] = [...BASE_COURSES];

  for (let i = 0; i < count; i++) {
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const diff = difficulties[Math.floor(Math.random() * difficulties.length)];
    const topicList = topics[cat];
    const topic = topicList[Math.floor(Math.random() * topicList.length)];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    
    courses.push({
      id: `gen_c${i + 100}`,
      title: `${prefix} ${topic}`,
      description: `A comprehensive guide to understanding ${topic} in the context of modern ${cat} applications. Perfect for ${diff.toLowerCase()} learners looking to level up.`,
      thumbnailUrl: `https://picsum.photos/800/600?grayscale&random=${i}`,
      difficulty: diff,
      totalXp: Math.floor(Math.random() * 1000) + 100,
      totalAdaReward: Math.floor(Math.random() * 50) + 5,
      lessonsCount: Math.floor(Math.random() * 15) + 3,
      category: cat,
      authorId: 'u_gen',
      isPublished: true
    });
  }

  return courses;
};

export const MOCK_COURSES = generateCourses(100);

export const MOCK_LESSONS: Record<string, Lesson[]> = {
  'c1': [
    {
      id: 'l1-1',
      courseId: 'c1',
      title: 'What is a Blockchain?',
      content: `
# Understanding Blockchain

A blockchain is a **distributed database** that is shared among the nodes of a computer network. As a database, a blockchain stores information electronically in digital format.

## Key Concepts
* **Decentralization**: No single entity controls the network.
* **Immutability**: Once data is written, it cannot be changed.
* **Transparency**: Anyone can verify the data on the public ledger.

### How it works
Blockchains are best known for their crucial role in cryptocurrency systems, such as Bitcoin, for maintaining a secure and decentralized record of transactions.
      `,
      videoUrl: 'https://www.youtube.com/embed/SSo_EIwHSd4',
      xpReward: 100,
      adaReward: 2,
      order: 1,
      quiz: [
        {
          id: 'q1',
          text: 'What is a key characteristic of blockchain?',
          options: ['Centralized Control', 'Immutability', 'Hidden Data', 'Temporary Storage'],
          correctOptionIndex: 1
        },
        {
          id: 'q2',
          text: 'Where is data stored in a blockchain?',
          options: ['On a single server', 'Distributed across nodes', 'In the cloud only', 'On a floppy disk'],
          correctOptionIndex: 1
        }
      ]
    },
    {
      id: 'l1-2',
      courseId: 'c1',
      title: 'Consensus Mechanisms',
      content: 'Learn about Proof of Work vs Proof of Stake...',
      xpReward: 150,
      adaReward: 3,
      order: 2,
      quiz: [
         {
          id: 'q3',
          text: 'Which mechanism does Cardano use?',
          options: ['Proof of Work', 'Proof of Stake', 'Proof of History', 'Proof of Authority'],
          correctOptionIndex: 1
        }
      ]
    }
  ]
};

export const MOCK_BADGES: Badge[] = [
  { id: 'b1', name: 'Early Adopter', description: 'Joined during the beta phase.', icon: 'Award', condition: 'Join before 2025' },
  { id: 'b2', name: 'Chain Breaker', description: 'Completed Blockchain Fundamentals.', icon: 'Link', condition: 'Complete Course C1' },
  { id: 'b3', name: 'Security Guru', description: 'Scored 100% on Security Quiz.', icon: 'Shield', condition: 'Perfect Score on C2' },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: 'SatoshiN', xp: 15400, badgesCount: 12 },
  { rank: 2, username: 'AdaLovelace', xp: 14200, badgesCount: 10 },
  { rank: 3, username: 'Vitalik_B', xp: 12800, badgesCount: 8 },
  { rank: 4, username: 'Web3Wizard', xp: 9500, badgesCount: 5 },
  { rank: 5, username: 'AdaExplorer', xp: 1250, badgesCount: 1 }, // Current User
];