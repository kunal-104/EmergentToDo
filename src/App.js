import { useState } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateId, DEFAULT_CATEGORIES, handleRecurringTask } from './utils/taskUtils';
import { Toaster } from 'sonner';

function App() {
  const [tasks, setTasks] = useLocalStorage('zenflow-tasks', []);
  const [categories, setCategories] = useLocalStorage('zenflow-categories', DEFAULT_CATEGORIES);

  const addTask = (taskData) => {
    const newTask = {
      id: generateId(),
      title: taskData.title,
      description: taskData.description || '',
      category: taskData.category || 'personal',
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate || null,
      tags: taskData.tags || [],
      recurring: taskData.recurring || false,
      recurringInterval: taskData.recurringInterval || 1,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const toggleTaskComplete = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedTask = {
      ...task,
      completed: !task.completed,
      completedAt: !task.completed ? new Date().toISOString() : null
    };

    setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));

    if (updatedTask.completed && task.recurring) {
      const newRecurringTask = handleRecurringTask(task);
      if (newRecurringTask) {
        setTasks(prev => [...prev, newRecurringTask]);
      }
    }
  };

  const addCategory = (categoryData) => {
    const newCategory = {
      id: generateId(),
      name: categoryData.name,
      color: categoryData.color || '#4F6F52',
      image: categoryData.image || ''
    };
    setCategories([...categories, newCategory]);
    return newCategory;
  };

  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              <Dashboard 
                tasks={tasks}
                categories={categories}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
                onToggleComplete={toggleTaskComplete}
                onAddCategory={addCategory}
              />
            } 
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;