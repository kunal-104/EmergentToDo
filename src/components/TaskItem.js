import { CheckCircle, Circle, Pencil, Trash, Tag } from '@phosphor-icons/react';
import { format, parseISO } from 'date-fns';
import { isTaskOverdue } from '../utils/taskUtils';
import { toast } from 'sonner';

const TaskItem = ({ task, categories, onToggleComplete, onEdit, onDelete }) => {
  const category = categories.find(c => c.id === task.category);
  const isOverdue = isTaskOverdue(task);

  const handleToggle = () => {
    onToggleComplete(task.id);
    if (!task.completed) {
      toast.success('Task completed! 🎉');
    }
  };

  const handleDelete = () => {
    onDelete(task.id);
    toast.success('Task deleted');
  };

  const priorityColors = {
    high: 'border-l-4 border-zen-error',
    medium: 'border-l-4 border-zen-warning',
    low: 'border-l-4 border-zen-info'
  };

  return (
    <div
      data-testid={`task-item-${task.id}`}
      className={`bg-white/40 backdrop-blur-sm rounded-2xl p-4 transition-all hover:bg-white/60 ${
        task.completed ? 'task-completed' : ''
      } ${priorityColors[task.priority]}`}
    >
      <div className="flex items-start gap-3">
        <button
          data-testid={`task-checkbox-${task.id}`}
          onClick={handleToggle}
          className="flex-shrink-0 mt-1 text-zen-brand hover:text-zen-brandHover transition-colors"
        >
          {task.completed ? (
            <CheckCircle size={24} weight="fill" />
          ) : (
            <Circle size={24} weight="regular" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`task-title font-medium text-zen-primary mb-1 ${
            task.completed ? 'line-through' : ''
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-zen-secondary mb-2">{task.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {category && (
              <span 
                className="px-2 py-1 rounded-full font-medium text-white"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </span>
            )}
            {task.dueDate && (
              <span className={`px-2 py-1 rounded-full font-mono ${
                isOverdue ? 'bg-zen-error text-white' : 'bg-zen-paper text-zen-secondary'
              }`}>
                {format(parseISO(task.dueDate), 'MMM dd')}
              </span>
            )}
            {task.tags && task.tags.length > 0 && (
              <span className="flex items-center gap-1 text-zen-muted">
                <Tag size={14} />
                {task.tags.join(', ')}
              </span>
            )}
            {task.recurring && (
              <span className="px-2 py-1 rounded-full bg-zen-info/20 text-zen-info font-medium">
                Recurring
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            data-testid={`edit-task-${task.id}`}
            onClick={() => onEdit(task)}
            className="text-zen-secondary hover:text-zen-brand transition-colors p-2 hover:bg-zen-paper rounded-lg"
          >
            <Pencil size={18} />
          </button>
          <button
            data-testid={`delete-task-${task.id}`}
            onClick={handleDelete}
            className="text-zen-secondary hover:text-zen-error transition-colors p-2 hover:bg-zen-paper rounded-lg"
          >
            <Trash size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;