// components/DoubtSolver.jsx
import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const DoubtSolver = ({ classLevel = "", subject = "", chapter = "" }) => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]); // { role: "user" | "model", text }
    const bottomRef = useRef(null);

    // remaining daily doubts
    const { data: usage } = useQuery({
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
                setMessages((prev) => [...prev, { role: "model", text: data.data.answer }]);
                queryClient.invalidateQueries({ queryKey: ["doubt-usage"] });
            }
        },
        onError: (err) => {
            console.log(err);
            const message = err.response?.data?.message || "Internal server error";
            toast.error(message);
            queryClient.invalidateQueries({ queryKey: ["doubt-usage"] });
        },
    });

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isPending]);

    const outOfDoubts = usage && usage.remaining === 0;

    const handleSend = async (e) => {
        e.preventDefault();
        const question = input.trim();
        if (!question || isPending || outOfDoubts) return;

        const history = messages; // conversation so far, before this question
        setMessages((prev) => [...prev, { role: "user", text: question }]);
        setInput("");

        try {
            await askDoubtAsync({
                question,
                history,
                context: { classLevel, subject, chapter },
            });
        } catch {
            // toast is shown in onError; roll back so the student can retry
            setMessages((prev) => prev.slice(0, -1));
            setInput(question);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) handleSend(e);
    };

    return (
        <div className="card bg-base-100 shadow-md border border-base-300 max-w-3xl mx-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
                <div>
                    <h2 className="font-semibold">AI Doubt Solver</h2>
                    <p className="text-xs opacity-60">
                        {[classLevel, subject, chapter].filter(Boolean).join(" • ") || "Ask any study question"}
                    </p>
                </div>
                {usage && (
                    <span className="badge badge-outline">{usage.remaining} left today</span>
                )}
            </div>

            <div className="h-96 overflow-y-auto p-4">
                {messages.length === 0 && (
                    <p className="text-center text-sm opacity-60 mt-16">
                        Type your doubt below, in Bangla or English.
                    </p>
                )}

                {messages.map((m, i) => (
                    <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
                        <div
                            className={`chat-bubble ${m.role === "user" ? "chat-bubble-primary" : "bg-base-200 text-base-content"
                                }`}
                        >
                            {m.role === "user" ? (
                                <p className="whitespace-pre-wrap">{m.text}</p>
                            ) : (
                                <div className="text-sm space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
                                    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                        {m.text}
                                    </ReactMarkdown>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {isPending && (
                    <div className="chat chat-start">
                        <div className="chat-bubble bg-base-200">
                            <span className="loading loading-dots loading-sm" />
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            <form onSubmit={handleSend} className="flex gap-2 p-3 border-t border-base-300">
                <textarea
                    className="textarea textarea-bordered flex-1 resize-none"
                    rows={2}
                    maxLength={1000}
                    placeholder={outOfDoubts ? "Daily limit reached" : "Write your doubt here..."}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={outOfDoubts}
                />
                <button
                    type="submit"
                    className="btn btn-primary self-end"
                    disabled={isPending || !input.trim() || outOfDoubts}
                >
                    {isPending ? <span className="loading loading-spinner loading-sm" /> : "Ask"}
                </button>
            </form>
        </div>
    );
};

export default DoubtSolver;