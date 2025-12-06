import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useTodos = () => {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (task) => {
        setTodos([
            ...todos,
            {
                id: uuidv4(),
                title: task.title,
                priority: task.priority || 'Medium',
                dueDate: task.dueDate || null,
                completed: false,
                createdAt: new Date().toISOString(),
            },
        ]);
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const updateTodo = (id, updatedTask) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, ...updatedTask } : todo
            )
        );
    };

    return { todos, addTodo, deleteTodo, toggleTodo, updateTodo };
};
