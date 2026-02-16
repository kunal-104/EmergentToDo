import { format, isToday, isPast, isThisWeek, startOfDay, addDays, parseISO } from 'date-fns';

export const PRIORITY_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};

export const DEFAULT_CATEGORIES = [
  { 
    id: 'work', 
    name: 'Work', 
    color: '#4F6F52',
    image: 'https://images.unsplash.com/photo-1761220603999-3a9381f00730?crop=entropy&cs=srgb&fm=jpg&q=85'
  },
  { 
    id: 'personal', 
    name: 'Personal', 
    color: '#606C38',
    image: 'https://images.unsplash.com/photo-1730112399212-636443606614?crop=entropy&cs=srgb&fm=jpg&q=85'
  },
  { 
    id: 'health', 
    name: 'Health', 
    color: '#BC6C25',
    image: 'https://images.unsplash.com/photo-1770493279113-77ab718354e6?crop=entropy&cs=srgb&fm=jpg&q=85'
  },
  { 
    id: 'finance', 
    name: 'Finance', 
    color: '#DDA15E',
    image: 'https://images.unsplash.com/photo-1758532843609-43d98fa8c23f?crop=entropy&cs=srgb&fm=jpg&q=85'
  }
];

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function isTaskOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  return isPast(startOfDay(parseISO(task.dueDate))) && !isToday(parseISO(task.dueDate));
}

export function getTasksByDate(tasks, date) {
  return tasks.filter(task => {
    if (!task.dueDate) return false;
    return format(parseISO(task.dueDate), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
  });
}

export function getTodayTasks(tasks) {
  return tasks.filter(task => {
    if (!task.dueDate) return !task.completed;
    return isToday(parseISO(task.dueDate)) && !task.completed;
  });
}

export function getUpcomingTasks(tasks) {
  return tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const taskDate = parseISO(task.dueDate);
    return !isPast(startOfDay(taskDate)) && !isToday(taskDate);
  });
}

export function getOverdueTasks(tasks) {
  return tasks.filter(task => isTaskOverdue(task));
}

export function getCompletionRate(tasks) {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function handleRecurringTask(task) {
  if (!task.recurring || !task.dueDate) return null;
  
  const newTask = {
    ...task,
    id: generateId(),
    completed: false,
    completedAt: null,
    dueDate: format(addDays(parseISO(task.dueDate), task.recurringInterval || 1), 'yyyy-MM-dd')
  };
  
  return newTask;
}