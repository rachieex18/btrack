// ─── PHASES ──────────────────────────────────────────────────────────────────
// DSA is now its own explicit phase-1 track — concept → implement → practice
const PHASES = [
  { id: 'p1', name: 'Phase 1 — Foundation', color: 'var(--accent-teal)', weeks: Array.from({length: 12}, (_, i) => i + 1) },
  { id: 'p2', name: 'Phase 2 — Full Stack Dev', color: 'var(--accent-blue)', weeks: Array.from({length: 20}, (_, i) => i + 13) },
  { id: 'p3', name: 'Phase 3 — Cloud + Advanced', color: 'var(--accent-amber)', weeks: Array.from({length: 20}, (_, i) => i + 33) },
  { id: 'p4', name: 'Phase 4 — AI Engineering', color: 'var(--accent-purple)', weeks: Array.from({length: 20}, (_, i) => i + 53) },
];

const CERTS = [
  { id: 'fcc-py', name: 'freeCodeCamp Scientific Computing with Python', status: 'available', unlockWeek: 4, when: 'Month 1', why: 'Validates Python fundamentals.', topics: ['Python', 'OOP', 'Data Structures'], link: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/', phase: 'p1' },
  { id: 'fcc-js', name: 'freeCodeCamp JavaScript Algorithms', status: 'available', unlockWeek: 8, when: 'Month 2', why: 'Solid JS credential.', topics: ['JS ES6+', 'Algorithms', 'Functional programming'], link: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', phase: 'p1' },
  { id: 'aws-saa', name: 'AWS Solutions Architect Associate (SAA-C03)', status: 'available', unlockWeek: 48, when: 'Month 12', why: 'Most valuable cloud cert. Opens cloud engineer roles.', topics: ['EC2', 'S3', 'RDS', 'Lambda', 'VPC'], link: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/', phase: 'p3' },
  { id: 'tf-dev', name: 'TensorFlow Developer Certificate', status: 'available', unlockWeek: 60, when: 'Month 15', why: 'Validates ML/DL skills. Recognised by Google.', topics: ['CNNs', 'NLP', 'TensorFlow', 'Keras'], link: 'https://www.tensorflow.org/certificate', phase: 'p4' },
];

const RESOURCES = {
  'Python + DSA': [
    { name: 'CS50P — Python', desc: "Harvard's Python course. Best free intro.", link: 'https://cs50.harvard.edu/python/', phase: 'Phase 1' },
    { name: 'Neetcode.io', desc: 'Best structured DSA roadmap + video explanations.', link: 'https://neetcode.io/', phase: 'Phase 1–4' },
    { name: 'VisuAlgo', desc: 'Visualising data structures and algorithms through animation.', link: 'https://visualgo.net/en', phase: 'Phase 1' },
    { name: 'LeetCode', desc: 'Primary DSA practice platform. Daily problems.', link: 'https://leetcode.com/', phase: 'Phase 1–4' },
  ],
  'Full Stack Dev': [
    { name: 'react.dev', desc: 'Official React docs. Best place to learn React now.', link: 'https://react.dev/', phase: 'Phase 2' },
    { name: 'The Odin Project', desc: 'Full stack curriculum. Excellent project-based.', link: 'https://www.theodinproject.com/', phase: 'Phase 2' },
  ],
  'AWS + Cloud': [
    { name: 'Adrian Cantrill SAA Course', desc: 'Best SAA-C03 course. Worth every rupee.', link: 'https://learn.cantrill.io/', phase: 'Phase 3' },
    { name: 'AWS Free Tier', desc: 'Always-free services to practise hands-on.', link: 'https://aws.amazon.com/free/', phase: 'Phase 3' },
  ],
  'AI Engineering': [
    { name: 'fast.ai Practical Deep Learning', desc: 'Top-down practical DL. Free. Exceptional.', link: 'https://course.fast.ai/', phase: 'Phase 4' },
    { name: 'Karpathy — Zero to Hero', desc: 'Build neural nets from scratch. Best series on YouTube.', link: 'https://karpathy.ai/zero-to-hero.html', phase: 'Phase 4' },
  ],
};

const WEEK_DATA = {};

// Concept-First Generator Helper
function generateWeekData(weekNum, phaseId, monthName, weekTitle, badge, topics) {
  const days = [];
  topics.forEach((topic, i) => {
    days.push({
      label: `Day ${(weekNum-1)*7 + i + 1}`,
      slots: [
        { tag: topic.primaryTag || 'project', title: topic.primary, detail: topic.detail || 'Deep dive into concepts. Code from scratch.', time: '8–10 AM' },
        { tag: topic.secondaryTag || 'web', title: topic.secondary || 'Concept Integration', detail: 'Apply concepts to a mini-project.', time: '10:15 AM–12:15 PM' },
        { tag: 'dsa', title: topic.dsaTitle || 'DSA Concept: Theory & Implementation', detail: topic.dsaDetail || 'Watch video, read theory, and write the data structure from scratch. No LeetCode yet.', time: '6–7:30 AM' }
      ]
    });
  });
  return { phase: phaseId, month: monthName, title: weekTitle, badge, days };
}

// Phase 1: Weeks 1-4 Explicit Concept-First DSA
WEEK_DATA[1] = {
  phase: 'p1', month: 'Month 1', title: 'Python basics + DSA Big-O', badge: 'teal',
  days: [
    { label: 'Day 1', slots: [{ tag: 'python', title: 'Python setup + variables', detail: 'Install Python, VS Code.', time: '8–10 AM' }, { tag: 'web', title: 'HTML5 Semantic Tags', detail: 'Build a static page structure from memory.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Concept: What is Big-O?', detail: 'Watch Neetcode/CS50 video on Time Complexity. Understand O(1) vs O(n).', time: '6–7:30 AM' }] },
    { label: 'Day 2', slots: [{ tag: 'python', title: 'Conditionals & Loops', detail: 'if/else, for/while.', time: '8–10 AM' }, { tag: 'web', title: 'Forms, Tables, Lists', detail: 'Build a contact form.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Concept: Space Complexity', detail: 'Understand how memory scales. O(1) vs O(n) space.', time: '6–7:30 AM' }] },
    { label: 'Day 3', slots: [{ tag: 'python', title: 'Functions & Scope', detail: 'def, *args, return values.', time: '8–10 AM' }, { tag: 'web', title: 'CSS Basics & Box Model', detail: 'Selectors, margin, padding.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Concept: Arrays under the hood', detail: 'Learn how arrays work in memory (contiguous blocks).', time: '6–7:30 AM' }] },
    { label: 'Day 4', slots: [{ tag: 'python', title: 'Modules & File I/O', detail: 'import, os, sys, open().', time: '8–10 AM' }, { tag: 'web', title: 'Flexbox Layouts', detail: 'Build a responsive navbar.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Implement: Dynamic Array', detail: 'Write a Python class that mimics a dynamic array with resize logic.', time: '6–7:30 AM' }] },
    { label: 'Day 5', slots: [{ tag: 'python', title: 'Error Handling', detail: 'try/except/finally.', time: '8–10 AM' }, { tag: 'web', title: 'CSS Grid', detail: 'grid-template-columns.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Walkthrough: Array Traversal', detail: 'Follow a video calculating sum/max of an array. Write the code along with it.', time: '6–7:30 AM' }] },
    { label: 'Day 6', slots: [{ tag: 'python', title: 'OOP Foundations', detail: 'Classes, __init__.', time: '8–10 AM' }, { tag: 'web', title: 'Mobile First Responsive', detail: 'Media queries.', time: '10:15 AM–12:15 PM' }, { tag: 'dsa', title: 'Practice: Built-in Array methods', detail: 'Master python list slicing, append, pop, sort.', time: '6–7:30 AM' }] },
    { label: 'Day 7', slots: [{ tag: 'project', title: 'Static Portfolio + Python CLI', detail: 'Deploy HTML/CSS site. Write a python script to parse a text file.', time: 'Full Day' }] },
  ]
};

WEEK_DATA[2] = generateWeekData(2, 'p1', 'Month 1', 'Strings & HashMaps Concepts', 'teal', [
  { primary: 'Python Strings Deep Dive', secondary: 'Advanced CSS Selectors', dsaTitle: 'Concept: Strings & ASCII', dsaDetail: 'Learn how chars map to ints (ASCII/Unicode). ord() and chr() in Python.' },
  { primary: 'Python Dicts & Sets', secondary: 'CSS Positioning', dsaTitle: 'Concept: What is Hashing?', dsaDetail: 'Watch theory on Hash Functions and Hash Tables. Understand collisions.' },
  { primary: 'Itertools & Collections', secondary: 'CSS Animations', dsaTitle: 'Concept: Set vs Map', dsaDetail: 'Understand when to use a Set (unique values) vs Dict (key-value).' },
  { primary: 'List/Dict Comprehensions', secondary: 'DOM Manipulation basics', dsaTitle: 'Implement: Simple HashMap', dsaDetail: 'Implement a basic HashMap class using arrays and a simple hash function.' },
  { primary: 'Python Decorators', secondary: 'JS Events', dsaTitle: 'Walkthrough: Two Sum', dsaDetail: 'Watch Neetcode Two Sum explanation. Code the Brute Force O(n^2) then the HashMap O(n).' },
  { primary: 'Python Generators', secondary: 'JS Fetch API', dsaTitle: 'Walkthrough: Valid Anagram', dsaDetail: 'Watch Neetcode. Code the sorting O(n log n) then frequency array O(n).' },
  { primary: 'Week 2 Review Project', secondary: 'Mini JS App', dsaTitle: 'Practice: Dict techniques', dsaDetail: 'Use collections.Counter and defaultdict extensively today.' },
]);

// 3-12 filler with concepts
for (let w = 3; w <= 12; w++) {
  WEEK_DATA[w] = generateWeekData(w, 'p1', `Month ${Math.ceil(w/4)}`, `Phase 1 Algorithms ${w}`, 'teal', [
    { primary: 'Python Advanced', secondary: 'Web Component', dsaTitle: `Concept: Linked Lists / Two Pointers part ${w}`, dsaDetail: 'Watch theory. Draw pointers on paper.' },
    { primary: 'Python Review', secondary: 'Web Component', dsaTitle: 'Implement: Node Class', dsaDetail: 'Code the underlying data structure from scratch. No built-in types.' },
    { primary: 'Python Review', secondary: 'Web Component', dsaTitle: 'Walkthrough: Basic Problem', dsaDetail: 'Follow a video solution step-by-step. Understand the intuition.' },
    { primary: 'Python Review', secondary: 'Web Component', dsaTitle: 'Practice: Easy Problem', dsaDetail: 'Try an easy problem on this topic. Allow hints after 15 mins.' },
    { primary: 'Python Review', secondary: 'Web Component', dsaTitle: 'Practice: Easy Problem', dsaDetail: 'Another easy problem to solidify the pattern.' },
    { primary: 'Weekend Build', secondary: 'Career Prep', dsaTitle: 'Review: Redo Walkthroughs', dsaDetail: 'Redo the walkthrough problems from memory. If stuck, review concept.' },
    { primary: 'Week Review', secondary: 'Log entries', dsaTitle: 'Rest / Planning', dsaDetail: 'Log progress and prepare for next week.' },
  ]);
}

const phase2Topics = ['React Fundamentals', 'Advanced Hooks', 'State Management (Zustand)', 'Next.js App Router', 'Full Stack with Prisma', 'Auth & Security', 'Docker Basics', 'Testing with Jest', 'CI/CD Pipelines', 'System Design'];
const phase3Topics = ['AWS IAM & Security', 'EC2 & VPC', 'S3 & Static Sites', 'RDS & DynamoDB', 'Lambda Functions', 'Serverless API Gateway', 'Infrastructure as Code', 'Exam Prep (SAA)', 'Advanced Cloud Arch', 'Multi-Region Setup'];
const phase4Topics = ['Math for AI', 'NumPy/Pandas Wrangling', 'Scikit-Learn ML', 'Neural Net Theory', 'PyTorch Basics', 'Transformers & Attention', 'Fine-Tuning Models', 'RAG Pipelines', 'AI Agents (LangChain)', 'AI Capstone'];

for (let w = 13; w <= 32; w++) {
  const tIdx = Math.floor((w-13)/2) % phase2Topics.length;
  WEEK_DATA[w] = generateWeekData(w, 'p2', `Month ${Math.ceil(w/4)}`, phase2Topics[tIdx], 'blue', [
    { primary: `${phase2Topics[tIdx]} Implementation`, secondary: 'Frontend Patterns', dsaTitle: 'DSA Maintenance', dsaDetail: '1 Medium problem from a past concept.' },
    { primary: `${phase2Topics[tIdx]} Best Practices`, secondary: 'Backend Patterns', dsaTitle: 'DSA Maintenance', dsaDetail: '1 Medium problem.' },
    { primary: 'Full Stack Integration', secondary: 'Database', dsaTitle: 'DSA Maintenance', dsaDetail: '1 Medium problem.' },
    { primary: 'Optimization Session', secondary: 'Performance', dsaTitle: 'DSA Maintenance', dsaDetail: '1 Medium problem.' },
    { primary: 'Testing & QA', secondary: 'Documentation', dsaTitle: 'System Design Concept', dsaDetail: 'Read chapter from Alex Xu.' },
    { primary: 'Deployment Prep', secondary: 'Production Deploy', dsaTitle: 'System Design Mock', dsaDetail: 'Design a basic system.' },
    { primary: 'Review & Plan', secondary: 'Update Status', dsaTitle: 'Rest', dsaDetail: 'Recover.' },
  ]);
}

for (let w = 33; w <= 52; w++) {
  const tIdx = Math.floor((w-33)/2) % phase3Topics.length;
  WEEK_DATA[w] = generateWeekData(w, 'p3', `Month ${Math.ceil(w/4)}`, phase3Topics[tIdx], 'amber', [
    { primaryTag: 'aws', primary: `${phase3Topics[tIdx]} Lab`, secondary: 'Cloud Design', dsaTitle: 'LeetCode Daily', dsaDetail: 'Attempt daily challenge.' },
    { primaryTag: 'aws', primary: 'Cloud Security/Cost', secondary: 'Architecture', dsaTitle: 'LeetCode Daily', dsaDetail: 'Attempt daily challenge.' },
    { primaryTag: 'python', primary: 'Boto3 Integration', secondary: 'Automation', dsaTitle: 'LeetCode Daily', dsaDetail: 'Attempt daily challenge.' },
    { primaryTag: 'aws', primary: 'Exam Prep Focus', secondary: 'Whitepapers', dsaTitle: 'LeetCode Daily', dsaDetail: 'Attempt daily challenge.' },
    { primaryTag: 'aws', primary: 'Scaling & Reliability', secondary: 'Drift Detection', dsaTitle: 'LeetCode Daily', dsaDetail: 'Attempt daily challenge.' },
    { primaryTag: 'project', primary: 'Cloud Project Build', secondary: 'Infrastructure Code', dsaTitle: 'System Design', dsaDetail: 'AWS specific design.' },
    { primaryTag: 'project', primary: 'Architecture Review', secondary: 'Log', dsaTitle: 'Rest', dsaDetail: 'Recover.' },
  ]);
}

for (let w = 53; w <= 72; w++) {
  const tIdx = Math.floor((w-53)/2) % phase4Topics.length;
  WEEK_DATA[w] = generateWeekData(w, 'p4', `Month ${Math.ceil(w/4)}`, phase4Topics[tIdx], 'purple', [
    { primaryTag: 'ai', primary: `${phase4Topics[tIdx]} Theory`, secondary: 'ML Implementation', dsaTitle: 'Math Review', dsaDetail: 'Linear Algebra / Calc.' },
    { primaryTag: 'ai', primary: 'Mathematical Foundation', secondary: 'Python Notebooks', dsaTitle: 'Math Review', dsaDetail: 'Stats / Prob.' },
    { primaryTag: 'ai', primary: 'Model Implementation', secondary: 'Evaluation Metrics', dsaTitle: 'Math Review', dsaDetail: 'Matrix operations.' },
    { primaryTag: 'ai', primary: 'Fine-Tuning/RAG', secondary: 'Vector DBs', dsaTitle: 'Math Review', dsaDetail: 'Derivatives.' },
    { primaryTag: 'ai', primary: 'Productionizing Models', secondary: 'LLM Ops', dsaTitle: 'AI Papers', dsaDetail: 'Read 1 foundational paper.' },
    { primaryTag: 'project', primary: 'AI Product Build', secondary: 'Deployment', dsaTitle: 'AI Project', dsaDetail: 'Continue build.' },
    { primaryTag: 'project', primary: 'AI Ethics/Bias Check', secondary: 'Final Log', dsaTitle: 'Rest', dsaDetail: 'Recover.' },
  ]);
}

window.trackerData = { PHASES, CERTS, RESOURCES, WEEK_DATA };

