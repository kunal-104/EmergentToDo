import { motion } from 'framer-motion';
import { ChartLine, CheckCircle } from '@phosphor-icons/react';
import { getCompletionRate, getTodayTasks, getOverdueTasks } from '../utils/taskUtils';

const StatsCard = ({ tasks, completionRate, delay = 0 }) => {
  const todayTasks = getTodayTasks(tasks);
  const overdueTasks = getOverdueTasks(tasks);
  const completedToday = todayTasks.filter(t => t.completed).length;

  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (completionRate / 100) * circumference;

  return (
    <motion.div
      className="col-span-1 md:col-span-2 lg:col-span-4 glass-card rounded-3xl p-6 flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      data-testid="stats-card"
    >
      <div className="flex items-center gap-2 mb-4">
        <ChartLine size={24} weight="duotone" className="text-zen-brand" />
        <h2 className="font-heading text-xl text-zen-primary">Progress</h2>
      </div>

      <div className="relative w-32 h-32 mb-4">
        <svg className="transform -rotate-90 w-32 h-32">
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="#E7E5E4"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            cx="64"
            cy="64"
            r="45"
            stroke="#4F6F52"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-zen-primary" data-testid="completion-rate">
            {completionRate}%
          </span>
        </div>
      </div>

      <div className="w-full space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-zen-secondary">Total Tasks</span>
          <span className="font-semibold text-zen-primary" data-testid="total-tasks">{tasks.length}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-zen-secondary">Completed Today</span>
          <span className="font-semibold text-zen-success" data-testid="completed-today">{completedToday}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-zen-secondary">Overdue</span>
          <span className="font-semibold text-zen-error" data-testid="overdue-tasks">{overdueTasks.length}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;