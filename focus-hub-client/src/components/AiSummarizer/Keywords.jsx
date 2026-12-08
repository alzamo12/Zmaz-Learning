import EmptyState from './EmptyState';

const Keywords = ({ keywords }) => {
    return (
        <div className="grid gap-3 sm:grid-cols-2">
            {keywords.length === 0 ? (
                <EmptyState text="No keywords were generated." />
            ) : (
                keywords.map((item, index) => (
                    <article
                        key={`${item.word}-${index}`}
                        className="rounded-xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary"
                    >
                        <h3 className="font-semibold">{item.word}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            {item.explanation}
                        </p>
                    </article>
                ))
            )}
        </div>
    );
};

export default Keywords;