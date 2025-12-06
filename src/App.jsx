import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterSortBar from './components/FilterSortBar';
import { useTodos } from './hooks/useTodos';

function App() {
    const { todos, addTodo, deleteTodo, toggleTodo, updateTodo } = useTodos();
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('date-added');

    const filteredSortedTodos = useMemo(() => {
        let result = [...todos];

        // Filter
        if (filter === 'active') {
            result = result.filter((todo) => !todo.completed);
        } else if (filter === 'completed') {
            result = result.filter((todo) => todo.completed);
        }

        // Sort
        result.sort((a, b) => {
            if (sort === 'due-date') {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            } else if (sort === 'priority') {
                const priorityOrder = { High: 0, Medium: 1, Low: 2 };
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            } else {
                // Date Added (default) - newest first
                return new Date(b.createdAt) - new Date(a.createdAt);
            }
        });

        return result;
    }, [todos, filter, sort]);

    return (
        <Layout>
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-2 text-gray-800">My Tasks</h1>
                <p className="text-gray-500">Stay organized and productive</p>
            </header>

            <TodoForm addTodo={addTodo} />

            <FilterSortBar
                filter={filter}
                setFilter={setFilter}
                sort={sort}
                setSort={setSort}
            />

            <TodoList
                todos={filteredSortedTodos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                updateTodo={updateTodo}
            />
        </Layout>
    );
}

export default App;
