import React from 'react';

const MaterialNavigationTabs = ({ tabs, setActiveTab, activeTab }) => {
    return (
        <div className="flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 dark:bg-transparent dark:border-primary shadow-md shadow-primary">
            {tabs.map(({ id, label, icon: Icon }) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${activeTab === id
                        ? "bg-sky-600 text-white"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                >
                    <Icon size={16} />
                    {label}
                </button>
            ))}
        </div>
    );
};

export default MaterialNavigationTabs;