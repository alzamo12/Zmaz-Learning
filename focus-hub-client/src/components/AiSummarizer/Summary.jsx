import { FileText } from 'lucide-react';
import React from 'react';

const Summary = ({ summary }) => {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:bg-transparent dark:border-primary shadow-md shadow-primary">
            <div className="mb-4 flex items-center gap-2">
                <FileText className="text-sky-500" size={20} />
                <h3 className="text-lg font-semibold">Page summary</h3>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-8 text-slate-700 dark:text-slate-300">
                {summary}
            </p>
        </article>
    );
};

export default Summary;