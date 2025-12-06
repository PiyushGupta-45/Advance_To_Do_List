import React from 'react';
import TodoItem from './TodoItem';
import { Layers } from 'lucide-react';

const TodoList = ({ todos, toggleTodo, deleteTodo, updateTodo }) => {
    if (todos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <Layers size={64} className="mb-4 opacity-50" />
                <p className="text-lg font-medium">No tasks found</p>
                <p className="text-sm">Add a new task to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                    updateTodo={updateTodo}
                />
            ))}
        </div>
    );
};

export default TodoList;
