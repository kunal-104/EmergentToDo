import { motion } from 'framer-motion';
import TaskItem from './TaskItem';
import { FolderOpen } from '@phosphor-icons/react';

const TaskList = ({ 
  tasks, 
  categories,
  onToggleComplete, 
  onEditTask, 
  onDeleteTask,
  delay = 0
}) => {
  return (
    <motion.div
      className="col-span-1 md:col-span-4 lg:col-span-6 glass-card rounded-3xl p-6 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      data-testid="task-list-container"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl text-zen-primary flex items-center gap-2">
          <FolderOpen size={28} weight="duotone" className="text-zen-brand" />
          Today's Tasks
        </h2>
        <span className="bg-zen-paper px-3 py-1 rounded-full text-sm font-medium text-zen-secondary">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-3 max-h-[600px]">
        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-zen-muted text-lg">No tasks for today</p>
            <p className="text-zen-muted text-sm mt-2">Click "New Task" to get started</p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + (index * 0.05), duration: 0.3 }}
            >
              <TaskItem
                task={task}
                categories={categories}
                onToggleComplete={onToggleComplete}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default TaskList;