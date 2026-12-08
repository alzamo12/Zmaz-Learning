import { LoaderCircle } from 'lucide-react';

const AiSummarizerLoader = () => {
    return (
        <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:bg-transparent dark:border-primary shadow-md shadow-primary">
            <LoaderCircle size={40} className="animate-spin text-sky-500" />
            <h2 className="mt-5 text-xl font-semibold">
                Creating your study material
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Gemini is analyzing your page and organizing the important
                concepts. This may take a little while.
            </p>
        </div>
    );
};

export default AiSummarizerLoader;