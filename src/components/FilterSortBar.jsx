import React from 'react';
import { ListFilter, ArrowUpDown } from 'lucide-react';
import clsx from 'clsx';

const FilterSortBar = ({ filter, setFilter, sort, setSort }) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
                <ListFilter size={20} className="text-gray-500" />
                <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                    {['all', 'active', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={clsx(
                                "px-3 py-1.5 rounded-md text-sm font-medium transition-all capitalize",
                                filter === f
                                    ? "bg-white text-indigo-600 shadow-sm border border-gray-200"
                                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-200"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <ArrowUpDown size={20} className="text-gray-500" />
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-gray-100 text-gray-700 border-none text-sm rounded-lg px-3 py-1.5 outline-none cursor-pointer hover:bg-gray-200 transition-colors"
                >
                    <option value="date-added">Date Added</option>
                    <option value="due-date">Due Date</option>
                    <option value="priority">Priority</option>
                </select>
            </div>
        </div>
    );
};

export default FilterSortBar;
