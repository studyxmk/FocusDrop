import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { Task } from '../types';

const AddTask: React.FC = () => {
  const navigate = useNavigate();
  const { addTask, activateTask } = useTasks();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(25);
  const [icon, setIcon] = useState('check_circle');

  const icons = ['check_circle', 'mail', 'edit_document', 'shopping_cart', 'fitness_center', 'code', 'menu_book', 'call'];

  const handleCreate = (startNow: boolean) => {
    if (!title.trim()) return;

    const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        description,
        durationMinutes: duration,
        completed: false,
        type: 'focus',
        icon
    };

    if (startNow) {
        activateTask(newTask);
        navigate('/');
    } else {
        addTask(newTask);
        navigate('/backburner');
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">close</span>
        </button>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">New Task</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 flex flex-col px-6 overflow-y-auto no-scrollbar">
        {/* Title Input */}
        <div className="mt-4 mb-6">
            <input
                type="text"
                placeholder="What are you working on?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                className="w-full bg-transparent text-3xl font-bold text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-white/20 border-none focus:ring-0 p-0"
            />
        </div>

        {/* Duration */}
        <div className="mb-8">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 block">Duration</label>
            <div className="flex flex-wrap gap-3">
                {[15, 25, 45, 60].map((mins) => (
                    <button
                        key={mins}
                        onClick={() => setDuration(mins)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                            duration === mins 
                            ? 'bg-primary text-primary-content border-primary' 
                            : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-primary/50'
                        }`}
                    >
                        {mins}m
                    </button>
                ))}
            </div>
        </div>

        {/* Icon Selection */}
        <div className="mb-8">
             <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 block">Icon</label>
             <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                 {icons.map((ic) => (
                     <button
                        key={ic}
                        onClick={() => setIcon(ic)}
                        className={`shrink-0 size-12 rounded-xl flex items-center justify-center transition-all border ${
                            icon === ic 
                            ? 'bg-primary/20 border-primary text-primary' 
                            : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400'
                        }`}
                     >
                         <span className="material-symbols-outlined">{ic}</span>
                     </button>
                 ))}
             </div>
        </div>

        {/* Description (Optional) */}
        <div className="mb-8">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 block">Notes (Optional)</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add details..."
                rows={3}
                className="w-full bg-white dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 p-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary resize-none"
            ></textarea>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 pt-2 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark">
        <div className="flex gap-3">
            <button 
                onClick={() => handleCreate(false)}
                className="flex-1 py-4 rounded-xl font-bold text-slate-600 dark:text-white bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
            >
                Add to List
            </button>
            <button 
                onClick={() => handleCreate(true)}
                disabled={!title.trim()}
                className={`flex-[2] py-4 rounded-xl font-bold text-primary-content transition-all shadow-lg ${
                    title.trim() 
                    ? 'bg-primary hover:bg-primary/90 shadow-primary/20' 
                    : 'bg-slate-300 dark:bg-white/10 text-slate-500 dark:text-white/20 cursor-not-allowed shadow-none'
                }`}
            >
                Start Focusing
            </button>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
