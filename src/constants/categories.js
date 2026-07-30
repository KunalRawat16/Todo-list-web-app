export const CATEGORIES = [
  { id: 'all', label: 'All Tasks', icon: 'HiMiniSquare3Stack3D', color: 'indigo' },
  { id: 'work', label: 'Work & Projects', icon: 'HiBriefcase', color: 'blue' },
  { id: 'personal', label: 'Personal', icon: 'HiUser', color: 'purple' },
  { id: 'health', label: 'Health & Fitness', icon: 'HiHeart', color: 'emerald' },
  { id: 'finance', label: 'Finance', icon: 'HiBanknotes', color: 'amber' },
  { id: 'shopping', label: 'Shopping', icon: 'HiShoppingCart', color: 'rose' },
  { id: 'ideas', label: 'Ideas & Learning', icon: 'HiLightBulb', color: 'cyan' },
];

export const PRIORITIES = {
  high: { label: 'High Priority', color: 'rose', badgeBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' },
  medium: { label: 'Medium Priority', color: 'amber', badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  low: { label: 'Low Priority', color: 'emerald', badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
};

export const INITIAL_TODOS = [
  {
    id: 1700000000001,
    text: 'Design TaskFlow Pro UI System',
    description: 'Implement glassmorphic styling, responsive layout, and dark mode palette using Tailwind CSS.',
    category: 'work',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    completed: true,
    pinned: true,
    subtasks: [
      { id: 1, text: 'Configure custom fonts and mesh gradient backgrounds', completed: true },
      { id: 2, text: 'Build responsive sidebar and header dashboard', completed: true },
      { id: 3, text: 'Add toast notification triggers', completed: true },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 1700000000002,
    text: 'Weekly Fitness & Hydration Goals',
    description: 'Complete 30 minutes cardio and track daily water intake (2.5 Liters).',
    category: 'health',
    priority: 'medium',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    completed: false,
    pinned: true,
    subtasks: [
      { id: 1, text: 'Morning workout session', completed: true },
      { id: 2, text: 'Evening stretch & yoga', completed: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 1700000000003,
    text: 'Review Q3 Financial Budget & Subscriptions',
    description: 'Audit cloud services, recurring developer tooling, and update expense ledger.',
    category: 'finance',
    priority: 'high',
    dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    completed: false,
    pinned: false,
    subtasks: [
      { id: 1, text: 'Cancel unused API subscriptions', completed: false },
      { id: 2, text: 'Export monthly bank statement PDF', completed: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 1700000000004,
    text: 'Explore React 19 Compiler Optimizations',
    description: 'Read official documentation on automatic memoization in React 19.',
    category: 'ideas',
    priority: 'low',
    dueDate: '',
    completed: false,
    pinned: false,
    subtasks: [],
    createdAt: new Date().toISOString(),
  }
];
