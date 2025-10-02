import { Task } from '@/types/Task';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Implement TaskCard component',
    description: 'Create the UI for the TaskCard component as per the design specs.',
    priority: 'high',
    dueDate: '2025-10-15',
    isCompleted: 'in-progress',
  },
  {
    id: '2',
    title: 'Develop TaskForm component',
    description: 'Build the form for adding and editing tasks.',
    priority: 'high',
    dueDate: '2025-10-20',
    isCompleted: 'pending',
  },
  {
    id: '3',
    title: 'Set up state management',
    description: 'Integrate a state management library (e.g., Redux, Zustand) to handle tasks.',
    priority: 'medium',
    dueDate: '2025-10-25',
    isCompleted: 'pending',
  },
  {
    id: '4',
    title: 'Create mock data for tasks',
    description: 'Generate a mock array of tasks for development and testing.',
    priority: 'low',
    dueDate: '2025-10-10',
    isCompleted: 'completed',
  },
  {
    id: '5',
    title: 'Design the main application layout',
    description: 'Structure the main layout of the application, including the header, sidebar, and content area.',
    priority: 'medium',
    dueDate: '2025-10-12',
    isCompleted: 'completed',
  },
];
