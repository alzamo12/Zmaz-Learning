import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import React from 'react';

const FlashCards = ({ card, cardIndex, flashcards, setShowAnswer, showAnswer, moveCard, restartCards }) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary sm:p-8">
            {!card ? (
                <p className="py-12 text-center text-slate-500">
                    No flashcards were generated for this page.
                </p>
            ) : (
                <>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>Active recall</span>
                        <span>
                            {cardIndex + 1} / {flashcards.length}
                        </span>
                    </div>

                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                            className="h-full rounded-full bg-sky-500 transition-all"
                            style={{
                                width: `${((cardIndex + 1) / flashcards.length) * 100
                                    }%`,
                            }}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowAnswer((value) => !value)}
                        className="mt-6 flex min-h-72 w-full flex-col items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 p-6 text-center transition hover:border-sky-300 dark:border-sky-900 dark:bg-sky-950/40"
                    >
                        <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                            {showAnswer ? "Answer" : "Question"}
                        </span>

                        <p className="mt-5 text-lg font-semibold leading-8 sm:text-xl">
                            {showAnswer ? card.answer : card.question}
                        </p>

                        <span className="mt-6 text-xs text-slate-500">
                            Click to{" "}
                            {showAnswer ? "see question" : "reveal answer"}
                        </span>
                    </button>

                    <div className="mt-5 flex items-center justify-between gap-3">
                        <button
                            type="button"
                            disabled={cardIndex === 0}
                            onClick={() => moveCard(-1)}
                            className="flex items-center gap-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm disabled:opacity-40 dark:border-slate-700"
                        >
                            <ChevronLeft size={17} />
                            Previous
                        </button>

                        <button
                            type="button"
                            onClick={restartCards}
                            className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                            aria-label="Restart flashcards"
                        >
                            <RotateCcw size={17} />
                        </button>

                        <button
                            type="button"
                            disabled={cardIndex === flashcards.length - 1}
                            onClick={() => moveCard(1)}
                            className="flex items-center gap-1 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={17} />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default FlashCards;