import React from 'react';

const EmptyState = ({ text }) => {
    return (
        <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
            {text}
        </div>
    );
};

export default EmptyState;