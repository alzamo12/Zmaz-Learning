import { Link } from "react-router";

const classes = [
    "Class 6", "Class 7", "Class 8", "Class 9",
    "Class 10", "Class 11", "Class 12",
];

const subjects = [
    "Bangla", "English", "Mathematics", "Higher Mathematics",
    "Physics", "Chemistry", "Biology", "ICT",
];

export default function QuestionFeed({
    className, setClassName, subject, setSubject, searchInput, setSearchInput, search, setSearch, page, setPage,
    data, isPending, isError, error, isFetching,handleDeleteQuestion, isDeletable
}) {


    function updateFilter(setter, value) {
        setter(value);
        setPage(1);
    }

    if (isPending) {
        return <p className="py-8 text-slate-500">Loading questions...</p>;
    }

    if (isError) {
        return (
            <p role="alert" className="py-8 text-red-600">
                {error.response?.data?.message || "Failed to load questions."}
            </p>
        );
    }

    const questions = data.questions;
    const pagination = data.pagination;

    console.log(data)

    return (
        <section className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ">
                <select
                    value={className}
                    onChange={(e) => updateFilter(setClassName, e.target.value)}
                    className="rounded-lg border p-3"
                >
                    <option value="" className="dark:bg-black text-base-content">All classes</option>
                    {classes.map((item) => (
                        <option className=" dark:bg-black text-base-content" key={item} value={item}>{item}</option>
                    ))}
                </select>

                <select
                    value={subject}
                    onChange={(e) => updateFilter(setSubject, e.target.value)}
                    className="rounded-lg border p-3"
                >
                    <option value="" className="dark:bg-black text-base-content">All subjects</option>
                    {subjects.map((item) => (
                        <option className="dark:bg-black text-base-content" key={item} value={item}>{item}</option>
                    ))}
                </select>

                <input
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            updateFilter(setSearch, searchInput.trim());
                        }
                    }}
                    placeholder="Search questions..."
                    className="rounded-lg border p-3"
                />

                <button
                    onClick={() => updateFilter(setSearch, searchInput.trim())}
                    className="rounded-lg bg-slate-900 px-4 py-3 font-medium text-white"
                >
                    Search
                </button>
            </div>

            {isFetching && (
                <p className="text-xs text-slate-500">Updating feed...</p>
            )}

            {questions?.length === 0 ? (
                <div className="rounded-xl border border-dashed p-8 text-center">
                    <h3 className="font-semibold">No questions found</h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Try different filters or ask the first question.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {questions.map((question) => (
                        <article
                            key={question._id}
                            className="rounded-xl border border-slate-200 bg-base-100 dark:text-white p-5 transition hover:border-sky-300"
                        >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">
                                        {question.className}
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                                        {question.subject}
                                    </span>
                                    {question.acceptedAnswerId && (
                                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                                            Answer accepted
                                        </span>
                                    )}
                                </div>

                              {
                                isDeletable &&
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteQuestion(question._id)}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-95 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-900/40"
                                    aria-label="Delete question"
                                    title="Delete question"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.8}
                                        stroke="currentColor"
                                        className="h-4 w-4"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 7h12m-10 0V5a1 1 0 011-1h6a1 1 0 011 1v2m-9 0l.7 13h6.6L15 7M10 11v5m4-5v5"
                                        />
                                    </svg>
                                    <span>Delete</span>
                                </button>
                              }
                            </div>

                            <Link
                                to={`/dashboard/post-questions/${question._id}`}
                                className="text-lg font-bold text-base-content hover:text-sky-700"
                            >
                                {question.title}
                            </Link>

                            {question.body && (
                                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-400">
                                    {question.body}
                                </p>
                            )}

                            {question.image?.url && (
                                <img
                                    src={question.image.url}
                                    alt="Attached question"
                                    loading="lazy"
                                    className="mt-3 max-h-64 rounded-lg object-contain"
                                />
                            )}

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm text-slate-500 dark:text-slate-400">
                                <span>By {question.author?.name || "Student"}</span>
                                <span>{question.answers?.length || 0} answers</span>
                                <Link
                                    to={`/dashboard/post-questions/${question._id}`}
                                    className="font-semibold text-primary"
                                >
                                    View question →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <div className="flex items-center justify-between gap-3">
                <button
                    disabled={page <= 1 || isFetching}
                    onClick={() => setPage((current) => current - 1)}
                    className="rounded-lg border px-4 py-2 disabled:opacity-40"
                >
                    Previous
                </button>

                <span className="text-sm text-slate-500">
                    Page {pagination.page} of {Math.max(1, pagination.totalPages)}
                </span>

                <button
                    disabled={page >= pagination.totalPages || isFetching}
                    onClick={() => setPage((current) => current + 1)}
                    className="rounded-lg border px-4 py-2 disabled:opacity-40"
                >
                    Next
                </button>
            </div>
        </section>
    );
}