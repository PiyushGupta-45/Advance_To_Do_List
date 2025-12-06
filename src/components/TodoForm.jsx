import React, { useState } from 'react';
import { Plus, Calendar, Flag } from 'lucide-react';

const TodoForm = ({ addTodo }) => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        addTodo({ title, priority, dueDate });
        setTitle('');
        setPriority('Medium');
        setDueDate('');
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8">
            <div className="flex flex-col gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-white text-gray-900 placeholder-gray-400 text-lg outline-none border border-gray-300 rounded-lg px-4 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />

                <div className="flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex gap-3">
                        <div className="relative group">
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="appearance-none bg-white text-gray-700 pl-9 pr-8 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors text-sm border border-gray-300 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 shadow-sm"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                            <Flag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>

                        <div className="relative group">
                            <input
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="bg-white text-gray-700 pl-9 pr-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors text-sm border border-gray-300 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 shadow-sm min-h-[38px]"
                            />
                            <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!title.trim()}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95"
                    >
                        <Plus size={20} />
                        Add Task
                    </button>
                </div>
            </div>
        </form>
    );
};

export default TodoForm;
