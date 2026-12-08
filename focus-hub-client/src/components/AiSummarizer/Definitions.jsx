import React from 'react';
import EmptyState from './EmptyState';

const Definitions = ({ definitions }) => {
    return (
        <div className="space-y-3">
            {definitions.length === 0 ? (
                <EmptyState text="No definitions were generated." />
            ) : (
                definitions.map((item, index) => (
                    <article
                        key={`${item.term}-${index}`}
                        className="rounded-xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary"
                    >
                        <h3 className="font-semibold text-sky-700 dark:text-sky-400">
                            {item.term}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                            {item.meaning}
                        </p>
                    </article>
                ))
            )}
        </div>
    );
};

export default Definitions;