import React from 'react';

const MaterialHeading = ({ material, flashcards, definitions, keywords, clearSelection }) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                        {material.subject}
                    </span>
                    <h2 className="mt-3 text-2xl font-bold">
                        {material.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        {flashcards.length} flashcards · {definitions.length}{" "}
                        definitions · {keywords.length} keywords
                    </p>
                </div>

                <button
                    type="button"
                    onClick={clearSelection}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                    New page
                </button>
            </div>

            {material.warnings?.length > 0 && (
                <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    {material.warnings.map((warning, index) => (
                        <p key={index}>{warning}</p>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MaterialHeading;