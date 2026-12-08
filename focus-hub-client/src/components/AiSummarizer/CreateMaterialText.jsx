import { BookOpen } from 'lucide-react';

const CreateMaterialText = () => {
    return (
        <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:bg-transparent dark:border-primary shadow-md shadow-primary">
            <div className="rounded-2xl bg-sky-100 p-4 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
                <BookOpen size={32} />
            </div>
            <h2 className="mt-5 text-xl font-semibold">Your study space</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Select a page and generate your first set of flashcards,
                definitions, and keywords.
            </p>
        </div>
    );
};

export default CreateMaterialText;