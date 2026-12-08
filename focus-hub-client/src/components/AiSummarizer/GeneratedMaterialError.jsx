import React from 'react';

const GeneratedMaterialError = ({ error }) => {
    return (
        <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
            {error}
        </div>
    );
};

export default GeneratedMaterialError;