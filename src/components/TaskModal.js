import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { X, Plus } from '@phosphor-icons/react';
import { format } from 'date-fns';
import { toast } from 'sonner';

const TaskModal = ({ isOpen, onClose, onSave, task, categories }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'personal',
    priority: 'medium',
    dueDate: '',
    tags: [],
    recurring: false,
    recurringInterval: 1
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        category: task.category || 'personal',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || '',
        tags: task.tags || [],
        recurring: task.recurring || false,
        recurringInterval: task.recurringInterval || 1
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'personal',
        priority: 'medium',
        dueDate: '',
        tags: [],
        recurring: false,
        recurringInterval: 1
      });
    }
  }, [task, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Please enter a task title');
      return;
    }
    onSave(formData);
    toast.success(task ? 'Task updated!' : 'Task created!');
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({ ...formData, tags: formData.tags.filter(tag => tag !== tagToRemove) });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-zen-bg border-zen-subtle" data-testid="task-modal">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-zen-primary">
            {task ? 'Edit Task' : 'Create New Task'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-zen-primary font-medium">Task Title *</Label>
            <Input
              id="title"
              data-testid="task-title-input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter task title..."
              className="bg-transparent border-b-2 border-zen-subtle focus:border-zen-brand px-0 py-3 text-lg outline-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-zen-primary font-medium">Description</Label>
            <Textarea
              id="description"
              data-testid="task-description-input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Add details about your task..."
              className="bg-zen-paper border-zen-subtle focus:border-zen-brand min-h-[100px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-zen-primary font-medium">Category</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category" data-testid="task-category-select" className="bg-zen-paper border-zen-subtle">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority" className="text-zen-primary font-medium">Priority</Label>
              <Select 
                value={formData.priority} 
                onValueChange={(value) => setFormData({ ...formData, priority: value })}
              >
                <SelectTrigger id="priority" data-testid="task-priority-select" className="bg-zen-paper border-zen-subtle">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate" className="text-zen-primary font-medium">Due Date</Label>
            <Input
              id="dueDate"
              data-testid="task-duedate-input"
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="bg-zen-paper border-zen-subtle focus:border-zen-brand"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-zen-primary font-medium">Tags</Label>
            <div className="flex gap-2">
              <Input
                data-testid="task-tag-input"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="Add a tag..."
                className="bg-zen-paper border-zen-subtle"
              />
              <button
                type="button"
                data-testid="add-tag-button"
                onClick={addTag}
                className="bg-zen-brand text-white rounded-lg px-4 hover:bg-zen-brandHover transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.tags.map(tag => (
                <span
                  key={tag}
                  data-testid={`task-tag-${tag}`}
                  className="bg-zen-accent text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-zen-error transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-zen-paper rounded-lg">
            <div>
              <Label htmlFor="recurring" className="text-zen-primary font-medium">Recurring Task</Label>
              <p className="text-sm text-zen-muted">Task will repeat after completion</p>
            </div>
            <Switch
              id="recurring"
              data-testid="task-recurring-switch"
              checked={formData.recurring}
              onCheckedChange={(checked) => setFormData({ ...formData, recurring: checked })}
            />
          </div>

          {formData.recurring && (
            <div className="space-y-2">
              <Label htmlFor="recurringInterval" className="text-zen-primary font-medium">
                Repeat every (days)
              </Label>
              <Input
                id="recurringInterval"
                data-testid="task-recurring-interval-input"
                type="number"
                min="1"
                value={formData.recurringInterval}
                onChange={(e) => setFormData({ ...formData, recurringInterval: parseInt(e.target.value) || 1 })}
                className="bg-zen-paper border-zen-subtle"
              />
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              data-testid="cancel-task-button"
              onClick={onClose}
              className="px-6 py-2 rounded-full bg-zen-paper text-zen-secondary hover:bg-zen-subtle transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-testid="save-task-button"
              className="px-6 py-2 rounded-full bg-zen-brand text-white hover:bg-zen-brandHover transition-colors shadow-lg shadow-zen-brand/20"
            >
              {task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskModal;