import { useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Plus } from '@phosphor-icons/react';
import TaskList from './TaskList';
import StatsCard from './StatsCard';
import FocusTimer from './FocusTimer';
import CalendarWidget from './CalendarWidget';
import TaskModal from './TaskModal';
import { getTodayTasks, getCompletionRate } from '../utils/taskUtils';

const Dashboard = ({ 
  tasks, 
  categories, 
  onAddTask, 
  onUpdateTask, 
  onDeleteTask, 
  onToggleComplete,
  onAddCategory 
}) => {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const todayTasks = getTodayTasks(tasks);
  const completionRate = getCompletionRate(tasks);

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleModalClose = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      onUpdateTask(editingTask.id, taskData);
    } else {
      onAddTask(taskData);
    }
    handleModalClose();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="min-h-screen bg-zen-bg relative overflow-hidden">
      <div className="noise-overlay fixed inset-0 z-0"></div>
      
      <div className="relative z-10 p-6 md:p-12 max-w-[1800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6"
        >
          <motion.div 
            className="col-span-1 md:col-span-4 lg:col-span-8 glass-card rounded-3xl p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-zen-primary tracking-tight mb-2">
              {getGreeting()}
            </h1>
            <p className="text-zen-secondary text-lg font-mono">
              {format(new Date(), 'EEEE, MMMM do, yyyy')}
            </p>
            <p className="text-zen-muted mt-4 text-base italic">
              "Productivity without the panic. A digital garden for your tasks."
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                data-testid="add-task-button"
                onClick={() => setIsTaskModalOpen(true)}
                className="bg-zen-brand text-zen-bg rounded-full px-8 py-3 font-medium hover:bg-zen-brandHover transition-colors shadow-lg shadow-zen-brand/20 flex items-center gap-2"
              >
                <Plus size={20} weight="bold" />
                New Task
              </button>
            </div>
          </motion.div>

          <StatsCard 
            tasks={tasks} 
            completionRate={completionRate}
            delay={0.2}
          />

          <FocusTimer delay={0.3} />

          <TaskList
            tasks={todayTasks}
            categories={categories}
            onToggleComplete={onToggleComplete}
            onEditTask={handleEditTask}
            onDeleteTask={onDeleteTask}
            delay={0.4}
          />

          <CalendarWidget
            tasks={tasks}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            delay={0.5}
          />
        </motion.div>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={handleModalClose}
        onSave={handleSaveTask}
        task={editingTask}
        categories={categories}
      />
    </div>
  );
};

export default Dashboard;