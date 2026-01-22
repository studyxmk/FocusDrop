import React, { createContext, useContext, useState } from 'react';
import { Task } from '../types';

interface TaskContextType {
  activeTask: Task | null;
  backburnerTasks: Task[];
  addTask: (task: Task) => void;
  setActiveTask: (task: Task | null) => void;
  activateTask: (task: Task) => void; // Moves from backburner to active
  moveToBackburner: (task: Task) => void; // Moves from active to backburner
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTask, setActiveTaskState] = useState<Task | null>({
      id: 'default-1',
      title: 'Wash the dishes',
      description: 'Clear the sink, clear your mind.',
      durationMinutes: 15,
      completed: false,
      type: 'focus',
      icon: 'water_drop'
  });

  const [backburnerTasks, setBackburnerTasks] = useState<Task[]>([
    { id: 'default-2', title: 'Email Marketing Team', description: 'Follow up on Q3 report', durationMinutes: 30, completed: false, type: 'focus', icon: 'mail' },
    { id: 'default-3', title: 'Buy Groceries', description: 'Milk, Eggs, Bread', durationMinutes: 45, completed: false, type: 'focus', icon: 'shopping_cart' },
    { id: 'default-4', title: 'Draft Project Proposal', description: 'Needs 30 mins focus', durationMinutes: 30, completed: false, type: 'focus', icon: 'edit_document' }
  ]);

  const addTask = (task: Task) => {
    setBackburnerTasks((prev) => [task, ...prev]);
  };

  const setActiveTask = (task: Task | null) => {
      setActiveTaskState(task);
  };

  const activateTask = (task: Task) => {
      // If there is currently an active task, move it to backburner
      if (activeTask) {
          setBackburnerTasks(prev => [activeTask, ...prev]);
      }
      
      // Remove the new task from backburner if it exists there
      setBackburnerTasks(prev => prev.filter(t => t.id !== task.id));
      
      // Set as active
      setActiveTaskState(task);
  };

  const moveToBackburner = (task: Task) => {
      setBackburnerTasks(prev => [task, ...prev]);
      if (activeTask?.id === task.id) {
          setActiveTaskState(null);
      }
  };
  
  return (
    <TaskContext.Provider value={{ activeTask, backburnerTasks, addTask, setActiveTask, activateTask, moveToBackburner }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within a TaskProvider');
  return context;
};
