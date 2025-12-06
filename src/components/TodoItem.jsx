import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Check, Clock, Flag } from 'lucide-react';
import clsx from 'clsx';

const priorityColors = {
    High: 'text-red-700 bg-red-100 border-red-200',
    Medium: 'text-yellow-700 bg-yellow-100 border-yellow-200',
    Low: 'text-green-700 bg-green-100 border-green-200',
};

const TodoItem = ({ todo, toggleTodo, deleteTodo, updateTodo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing]);

    const handleUpdate = () => {
        if (editTitle.trim()) {
            updateTodo(todo.id, { title: editTitle });
        } else {
            setEditTitle(todo.title);
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleUpdate();
        if (e.key === 'Escape') {
            setEditTitle(todo.title);
            setIsEditing(false);
        }
    };

    const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

    return (
        <div
            className={clsx(
                "group flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-all duration-300",
                todo.completed ? "opacity-60 bg-gray-50" : "opacity-100"
            )}
        >
            <button
                onClick={() => toggleTodo(todo.id)}
                className={clsx(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0",
                    todo.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-indigo-500"
                )}
            >
                {todo.completed && <Check size={14} strokeWidth={3} />}
            </button>

            <div className="flex-1 min-w-0">
                {isEditing ? (
                    <input
                        ref={inputRef}
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={handleUpdate}
                        onKeyDown={handleKeyDown}
                        className="w-full bg-white text-gray-900 text-lg font-medium outline-none border border-gray-300 rounded px-2 py-1 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                ) : (
                    <h3
                        onClick={() => !todo.completed && setIsEditing(true)}
                        className={clsx(
                            "text-lg font-medium text-gray-800 truncate transition-all cursor-text",
                            todo.completed ? "line-through text-gray-500" : ""
                        )}
                        title="Click to edit"
                    >
                        {todo.title}
                    </h3>
                )}

                <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className={clsx("px-2 py-0.5 rounded border flex items-center gap-1", priorityColors[todo.priority])}>
                        <Flag size={10} />
                        {todo.priority}
                    </span>

                    {todo.dueDate && (
                        <span className={clsx(
                            "flex items-center gap-1",
                            isOverdue ? "text-red-600 font-bold" : "text-gray-500"
                        )}>
                            <Clock size={10} />
                            {new Date(todo.dueDate).toLocaleDateString()}
                            {isOverdue && " (Overdue)"}
                        </span>
                    )}
                </div>
            </div>

            <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50 opacity-0 group-hover:opacity-100 flex-shrink-0"
                title="Delete task"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};

export default TodoItem;
