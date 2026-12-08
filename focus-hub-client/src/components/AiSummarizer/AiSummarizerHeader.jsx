import { Sparkles } from 'lucide-react';

const AiSummarizerHeader = () => {
    return (
        <header className="mb-8">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                <Sparkles size={17} />
                Zmaz Learning AI TOOL
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Turn pages into knowledge.
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
                Upload a textbook page and let AI create flashcards, definitions,
                keywords, and a concise summary for you.
            </p>
        </header>
    );
};

export default AiSummarizerHeader;