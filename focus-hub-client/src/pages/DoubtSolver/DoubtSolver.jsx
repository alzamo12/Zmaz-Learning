// // components/DoubtSolver.jsx
// import { useState, useRef, useEffect } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import toast from "react-hot-toast";
// import ReactMarkdown from "react-markdown";
// import remarkMath from "remark-math";
// import rehypeKatex from "rehype-katex";
// import "katex/dist/katex.min.css";
// import useAxiosSecure from "../../hooks/useAxiosSecure";

// const DoubtSolver = ({ classLevel = "", subject = "", chapter = "" }) => {
//     const axiosSecure = useAxiosSecure();
//     const queryClient = useQueryClient();
//     const [input, setInput] = useState("");
//     const [messages, setMessages] = useState([]); // { role: "user" | "model", text }
//     const bottomRef = useRef(null);

//     // remaining daily doubts
//     const { data: usage } = useQuery({
//         queryKey: ["doubt-usage"],
//         queryFn: async () => {
//             const res = await axiosSecure.get("/ai/doubts/usage");
//             return res.data;
//         },
//     });

//     const { mutateAsync: askDoubtAsync, isPending } = useMutation({
//         mutationFn: async (payload) => {
//             const res = await axiosSecure.post("/ai/doubts", payload);
//             return res.data;
//         },
//         onSuccess: (data) => {
//             if (data.success) {
//                 setMessages((prev) => [...prev, { role: "model", text: data.data.answer }]);
//                 queryClient.invalidateQueries({ queryKey: ["doubt-usage"] });
//             }
//         },
//         onError: (err) => {
//             console.log(err);
//             const message = err.response?.data?.message || "Internal server error";
//             toast.error(message);
//             queryClient.invalidateQueries({ queryKey: ["doubt-usage"] });
//         },
//     });

//     useEffect(() => {
//         bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messages, isPending]);

//     const outOfDoubts = usage && usage.remaining === 0;

//     const handleSend = async (e) => {
//         e.preventDefault();
//         const question = input.trim();
//         if (!question || isPending || outOfDoubts) return;

//         const history = messages; // conversation so far, before this question
//         setMessages((prev) => [...prev, { role: "user", text: question }]);
//         setInput("");

//         try {
//             await askDoubtAsync({
//                 question,
//                 history,
//                 context: { classLevel, subject, chapter },
//             });
//         } catch {
//             // toast is shown in onError; roll back so the student can retry
//             setMessages((prev) => prev.slice(0, -1));
//             setInput(question);
//         }
//     };

//     const handleKeyDown = (e) => {
//         if (e.key === "Enter" && !e.shiftKey) handleSend(e);
//     };

//     return (
//         <div className="card bg-base-100 shadow-md border border-base-300 max-w-3xl mx-auto">
//             <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
//                 <div>
//                     <h2 className="font-semibold">AI Doubt Solver</h2>
//                     <p className="text-xs opacity-60">
//                         {[classLevel, subject, chapter].filter(Boolean).join(" • ") || "Ask any study question"}
//                     </p>
//                 </div>
//                 {usage && (
//                     <span className="badge badge-outline">{usage.remaining} left today</span>
//                 )}
//             </div>

//             <div className="h-96 overflow-y-auto p-4">
//                 {messages.length === 0 && (
//                     <p className="text-center text-sm opacity-60 mt-16">
//                         Type your doubt below, in Bangla or English.
//                     </p>
//                 )}

//                 {messages.map((m, i) => (
//                     <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
//                         <div
//                             className={`chat-bubble ${m.role === "user" ? "chat-bubble-primary" : "bg-base-200 text-base-content"
//                                 }`}
//                         >
//                             {m.role === "user" ? (
//                                 <p className="whitespace-pre-wrap">{m.text}</p>
//                             ) : (
//                                 <div className="text-sm space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
//                                     <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
//                                         {m.text}
//                                     </ReactMarkdown>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 ))}

//                 {isPending && (
//                     <div className="chat chat-start">
//                         <div className="chat-bubble bg-base-200">
//                             <span className="loading loading-dots loading-sm" />
//                         </div>
//                     </div>
//                 )}
//                 <div ref={bottomRef} />
//             </div>

//             <form onSubmit={handleSend} className="flex gap-2 p-3 border-t border-base-300">
//                 <textarea
//                     className="textarea textarea-bordered flex-1 resize-none"
//                     rows={2}
//                     maxLength={1000}
//                     placeholder={outOfDoubts ? "Daily limit reached" : "Write your doubt here..."}
//                     value={input}
//                     onChange={(e) => setInput(e.target.value)}
//                     onKeyDown={handleKeyDown}
//                     disabled={outOfDoubts}
//                 />
//                 <button
//                     type="submit"
//                     className="btn btn-primary self-end"
//                     disabled={isPending || !input.trim() || outOfDoubts}
//                 >
//                     {isPending ? <span className="loading loading-spinner loading-sm" /> : "Ask"}
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default DoubtSolver;



import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const suggestions = [
    {
        title: "Explain a concept",
        description: "Understand a difficult topic step by step.",
        question: "Explain a difficult concept step by step, with an example.",
        icon: "book",
    },
    {
        title: "Solve a numerical",
        description: "Learn the method, not just the answer.",
        question: "Help me solve a numerical problem step by step.",
        icon: "calculator",
    },
    {
        title: "Understand a formula",
        description: "Learn what each symbol means and when to use it.",
        question: "Explain an important formula, its symbols, and when to use it.",
        icon: "formula",
    },
];

const SuggestionIcon = ({ type }) => {
    const common = {
        width: 21,
        height: 21,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
    };

    if (type === "book") {
        return (
            <svg {...common}>
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                <path d="M4 5.5v16M8 7h8M8 11h7" />
            </svg>
        );
    }

    if (type === "calculator") {
        return (
            <svg {...common}>
                <rect x="5" y="2.5" width="14" height="19" rx="2" />
                <path d="M8 6h8v4H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
            </svg>
        );
    }

    return (
        <svg {...common}>
            <path d="M5 4h14M5 9h14M5 14h8M5 19h14" />
            <path d="m16 12 3 3-3 3" />
        </svg>
    );
};

const DoubtSolver = ({
    classLevel = "",
    subject = "",
    chapter = "",
}) => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    const contextLabel = [
        classLevel,
        subject,
        chapter,
    ].filter(Boolean);

    const { data: usage, isLoading: usageLoading } = useQuery({
        queryKey: ["doubt-usage"],
        queryFn: async () => {
            const res = await axiosSecure.get("/ai/doubts/usage");
            return res.data;
        },
    });

    const { mutateAsync: askDoubtAsync, isPending } = useMutation({
        mutationFn: async (payload) => {
            const res = await axiosSecure.post("/ai/doubts", payload);
            return res.data;
        },

        onSuccess: (data) => {
            if (data.success) {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "model",
                        text: data.data.answer,
                    },
                ]);

                queryClient.invalidateQueries({
                    queryKey: ["doubt-usage"],
                });
            } else {
                toast.error(
                    data.message || "Could not generate an answer."
                );
            }
        },

        onError: (err) => {
            console.error(err);

            toast.error(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );

            queryClient.invalidateQueries({
                queryKey: ["doubt-usage"],
            });
        },
    });

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, isPending]);

    const outOfDoubts =
        usage?.remaining != null &&
        usage.remaining <= 0;

    const handleSend = async (e) => {
        e?.preventDefault();

        const question = input.trim();

        if (
            !question ||
            isPending ||
            outOfDoubts
        ) {
            return;
        }

        // Keep the conversation history before adding this question.
        const history = messages;

        // Show the question immediately for a responsive experience.
        setMessages((prev) => [
            ...prev,
            { role: "user", text: question },
        ]);

        setInput("");

        try {
            await askDoubtAsync({
                question,
                history,
                context: {
                    classLevel,
                    subject,
                    chapter,
                },
            });
        } catch {
            // Remove only the failed question, not other messages.
            setMessages((prev) => {
                const index = prev.findLastIndex(
                    (message) =>
                        message.role === "user" &&
                        message.text === question
                );

                if (index === -1) return prev;

                return prev.filter((_, i) => i !== index);
            });

            setInput(question);
        }
    };

    const handleKeyDown = (e) => {
        if (
            e.key === "Enter" &&
            !e.shiftKey &&
            !e.nativeEvent.isComposing
        ) {
            e.preventDefault();
            handleSend(e);
        }
    };

    const startSuggestion = (question) => {
        setInput(question);
        inputRef.current?.focus();
    };

    return (
        <section className="mx-auto w-full max-w-5xl space-y-5">

            {/* Page introduction */}
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-secondary">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/30">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M12 3 14.8 9.2 21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8z" />
                        </svg>
                    </span>
                    YOUR LEARNING SPACE
                </div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            AI Doubt Solver
                        </h1>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-base-content/65 sm:text-base">
                            Stuck on a concept? Work through it with
                            step-by-step explanations designed to help
                            you understand, not just memorize.
                        </p>
                    </div>

                    {/* Daily usage */}
                    <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-base-300 bg-base-100 px-4 py-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-secondary">
                            <svg
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                            </svg>
                        </div>

                        <div>
                            <p className="text-xs text-base-content/60">
                                Daily doubts
                            </p>
                            <p className="text-sm font-bold">
                                {usageLoading
                                    ? "Loading..."
                                    : usage
                                        ? `${usage.remaining} remaining`
                                        : "Usage unavailable"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main study workspace */}
            <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">

                {/* Conversation header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 bg-base-200/40 px-4 py-4 sm:px-6 overflow-y-hidden">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/40 text-secondary">
                            <svg
                                width="23"
                                height="23"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" />
                            </svg>
                        </div>

                        <div>
                            <h2 className="font-semibold">
                                ZMAZ Learning AI
                            </h2>
                            <p className="mt-0.5 text-xs text-base-content/60">
                                {contextLabel.length
                                    ? contextLabel.join(" · ")
                                    : "Ask about any study topic"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-base-content/60">
                        <span className="h-2 w-2 rounded-full bg-success" />
                        Ready to learn
                    </div>
                </div>

                {/* Message area */}
                <div
                    className="h-[420px] space-y-5 overflow-y-auto overscroll-contain px-4 py-5 sm:h-[500px] sm:px-6 sm:py-6"
                    aria-label="Conversation"
                    aria-live="polite"
                    aria-busy={isPending}
                >
                    {messages.length === 0 && (
                        <div className="flex min-h-full flex-col justify-center">
                            <div className="mx-auto w-full max-w-2xl">
                                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-secondary">
                                    <svg
                                        width="31"
                                        height="31"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                                        <path d="M8 7h8M8 11h6" />
                                    </svg>
                                </div>

                                <div className="mb-7 text-center">
                                    <h3 className="text-xl font-bold sm:text-2xl">
                                        What are you working on?
                                    </h3>
                                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-base-content/60">
                                        Ask a question, share a confusing
                                        formula, or get help understanding
                                        a difficult concept.
                                    </p>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-3">
                                    {suggestions.map((item) => (
                                        <button
                                            key={item.title}
                                            type="button"
                                            onClick={() =>
                                                startSuggestion(item.question)
                                            }
                                            disabled={outOfDoubts}
                                            className="group rounded-xl border border-base-300 bg-base-100 p-4 text-left transition-colors hover:border-secondary/50 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-secondary transition-colors group-hover:bg-primary/40">
                                                <SuggestionIcon
                                                    type={item.icon}
                                                />
                                            </span>

                                            <span className="block text-sm font-semibold">
                                                {item.title}
                                            </span>
                                            <span className="mt-1.5 block text-xs leading-5 text-base-content/60">
                                                {item.description}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {messages.map((message, index) => {
                        const isUser = message.role === "user";

                        return (
                            <div
                                key={`${index}-${message.role}`}
                                className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""
                                    }`}
                            >
                                <div
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isUser
                                            ? "bg-secondary text-secondary-content"
                                            : "border border-primary/40 bg-primary/20 text-secondary"
                                        }`}
                                    aria-hidden="true"
                                >
                                    {isUser ? (
                                        <svg
                                            width="19"
                                            height="19"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <circle cx="12" cy="8" r="4" />
                                            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                        </svg>
                                    ) : (
                                        <SuggestionIcon type="book" />
                                    )}
                                </div>

                                <div
                                    className={`min-w-0 max-w-[88%] sm:max-w-[82%] ${isUser ? "text-right" : ""
                                        }`}
                                >
                                    <p className="mb-1.5 px-1 text-xs font-semibold text-base-content/60">
                                        {isUser ? "You" : "ZNAZ Learning AI"}
                                    </p>

                                    <div
                                        className={`rounded-2xl px-4 py-3 text-left text-sm leading-7 ${isUser
                                                ? "rounded-tr-sm bg-secondary text-secondary-content"
                                                : "rounded-tl-sm border border-base-300 bg-base-200/60 text-base-content"
                                            }`}
                                    >
                                        {isUser ? (
                                            <p className="whitespace-pre-wrap break-words">
                                                {message.text}
                                            </p>
                                        ) : (
                                            <div className="break-words [&_h1]:mb-3 [&_h1]:mt-4 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:font-semibold [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_li]:pl-1 [&_strong]:font-bold [&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-secondary [&_blockquote]:pl-3 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-base-300 [&_pre]:p-3 [&_code]:rounded [&_code]:bg-base-300 [&_code]:px-1 [&_.katex-display]:my-4 [&_.katex-display]:overflow-x-auto [&_hr]:my-4 [&_hr]:border-base-300">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkMath]}
                                                    rehypePlugins={[rehypeKatex]}
                                                >
                                                    {message.text}
                                                </ReactMarkdown>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {isPending && (
                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/20 text-secondary">
                                <SuggestionIcon type="book" />
                            </div>

                            <div>
                                <p className="mb-1.5 px-1 text-xs font-semibold text-base-content/60">
                                    ZMAZ Learning AI
                                </p>
                                <div className="flex items-center gap-3 rounded-2xl rounded-tl-sm border border-base-300 bg-base-200/60 px-4 py-3">
                                    <span className="loading loading-dots loading-sm text-secondary" />
                                    <span className="text-xs text-base-content/60">
                                        Working through your question...
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {outOfDoubts && (
                        <div className="rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
                            <p className="font-semibold">
                                Daily question limit reached
                            </p>
                            <p className="mt-1 text-base-content/70">
                                You have used today's available doubts.
                                Come back when your limit resets.
                            </p>
                        </div>
                    )}

                    <div ref={bottomRef} />
                </div>

                {/* Composer */}
                <div className="border-t border-base-300 bg-base-200/30 p-3 sm:p-5">
                    <form
                        onSubmit={handleSend}
                        className="mx-auto max-w-3xl"
                    >
                        <div className="rounded-2xl border border-base-300 bg-base-100 transition-colors focus-within:border-secondary/60 focus-within:ring-2 focus-within:ring-primary/30">
                            <textarea
                                ref={inputRef}
                                className="textarea min-h-24 w-full resize-none border-0 bg-transparent px-4 pt-4 text-sm leading-6 outline-none focus:border-0 focus:outline-none focus:ring-0"
                                rows={3}
                                maxLength={1000}
                                placeholder={
                                    outOfDoubts
                                        ? "Your daily limit has been reached."
                                        : "Ask your question in Bangla or English..."
                                }
                                aria-label="Write your study question"
                                value={input}
                                onChange={(e) =>
                                    setInput(e.target.value)
                                }
                                onKeyDown={handleKeyDown}
                                disabled={outOfDoubts || isPending}
                            />

                            <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3">
                                <div className="flex items-center gap-2 pl-1 text-xs text-base-content/50">
                                    <svg
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 3v18M3 12h18" />
                                    </svg>
                                    <span>
                                        Enter to send · Shift + Enter for a new line
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-xs tabular-nums text-base-content/45">
                                        {input.length}/1000
                                    </span>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-sm min-w-24 gap-2 rounded-lg font-semibold text-secondary-content"
                                        disabled={
                                            isPending ||
                                            !input.trim() ||
                                            outOfDoubts
                                        }
                                    >
                                        {isPending ? (
                                            <>
                                                <span className="loading loading-spinner loading-xs" />
                                                Thinking
                                            </>
                                        ) : (
                                            <>
                                                Ask doubt
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <p className="mt-3 text-center text-xs leading-5 text-base-content/50">
                            Use AI to understand the steps. Always verify
                            important answers with your textbook.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default DoubtSolver;
