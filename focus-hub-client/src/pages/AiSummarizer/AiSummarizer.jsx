import { useEffect, useRef, useState } from "react";
import {
    Image as ImageIcon,
    BookOpen,
    Layers,
    Tags,
    FileText,
} from "lucide-react";

import Swal from 'sweetalert2';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import LoadingSpinner from "../../components/Spinner/LoadingSpinner";
import AiSummarizerHeader from "../../components/AiSummarizer/AiSummarizerHeader";
import AiSummarizerUploadPanel from "../../components/AiSummarizer/AiSummarizerUploadPanel";
import GeneratedMaterialError from "../../components/AiSummarizer/GeneratedMaterialError";
import AiSummarizerLoader from "../../components/AiSummarizer/AiSummarizerLoader";
import CreateMaterialText from "../../components/AiSummarizer/CreateMaterialText";
import MaterialHeading from "../../components/AiSummarizer/MaterialHeading";
import MaterialNavigationTabs from "../../components/AiSummarizer/MaterialNavigationTabs";
import FlashCards from "../../components/AiSummarizer/FlashCards";
import Definitions from "../../components/AiSummarizer/Definitions";
import Keywords from "../../components/AiSummarizer/Keywords";
import Summary from "../../components/AiSummarizer/Summary";


const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8 MB

const tabs = [
    { id: "flashcards", label: "Flashcards", icon: Layers },
    { id: "definitions", label: "Definitions", icon: BookOpen },
    { id: "keywords", label: "Keywords", icon: Tags },
    { id: "summary", label: "Summary", icon: FileText },
];

const AiSummarizer = () => {
    const inputRef = useRef(null);

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [material, setMaterial] = useState(null);
    // const [savedMaterials, setSavedMaterials] = useState([]);
    const [activeTab, setActiveTab] = useState("flashcards");
    const [currentCard, setCurrentCard] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [dragging, setDragging] = useState(false);



    /* ---------- Image preview URL (created + cleaned up) ---------- */
    useEffect(() => {
        if (!file) {
            setPreview("");
            return;
        }

        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [file]);

    const { data: savedMaterials, isLoading: getLoading } = useQuery({
        queryKey: ["summarization"],
        queryFn: async () => {
            const res = await axiosSecure.get(`/summarization?email=${user?.email}`);
            return res.data
        }
    })

    const { mutateAsync: summarizerAsync, isPending: insertPending } = useMutation({
        mutationFn: async (data) => {
            const res = await axiosSecure.post(`/ai/summarize`, data);
            return res.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['summarization'] });

            toast.success("data inserted successfully")
        }
    });

    const { mutateAsync: deleteAsync, isPending: deletePending } = useMutation({
        mutationFn: async (id) => {
            const res = await axiosSecure.delete(`/summarization/${id}`);
            console.log(res.data)
            return res.data
        },
        onSuccess: async () => {
            queryClient.invalidateQueries(['summarization']);

            toast.success("deleted successfully")
        }
    });

    /* ---------- Helpers ---------- */
    function resetStudyView() {
        setActiveTab("flashcards");
        setCurrentCard(0);
        setShowAnswer(false);
    }

    function selectFile(selectedFile) {
        setError("");

        if (!selectedFile) return;

        if (!ALLOWED_TYPES.includes(selectedFile.type)) {
            setError("Choose a JPG, PNG, or WebP image.");
            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setError("Your image must be smaller than 8 MB.");
            return;
        }

        setFile(selectedFile);
        setMaterial(null);
        resetStudyView();
    }

    async function handleGenerate() {
        if (!file || loading) return;

        setLoading(true);
        setError("");

        try {
            // const generated = await generateStudyMaterial(file);
            const formData = new FormData();
            formData.append("page", file);
            const generated = await summarizerAsync(formData);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Could not generate study material. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    function openMaterial(item) {
        if (loading) return;

        setMaterial(item);
        setFile(null);
        setError("");
        resetStudyView();
    }

    async function handleDelete(id) {
        if (loading) return;
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {

                try {
                    await deleteAsync(id);

                } catch (err) {
                    setError(
                        err.response?.data?.message || "Could not delete this material."
                    );
                }
            }
        });


    }

    function clearSelection() {
        setFile(null);
        setMaterial(null);
        setError("");
        resetStudyView();
    }

    /* ---------- Derived data ---------- */
    const flashcards = material?.flashcards || [];
    const definitions = material?.definitions || [];
    const keywords = material?.keywords || [];

    // Keep the index valid even if the card list changes.
    const cardIndex = Math.min(
        currentCard,
        Math.max(flashcards.length - 1, 0)
    );
    const card = flashcards[cardIndex];

    function moveCard(direction) {
        setCurrentCard(
            Math.max(0, Math.min(flashcards.length - 1, cardIndex + direction))
        );
        setShowAnswer(false);
    }

    function restartCards() {
        setCurrentCard(0);
        setShowAnswer(false);
    };

    if (getLoading || insertPending) {
        return <LoadingSpinner />
    }
    console.log(inputRef)

    /* ---------- Render ---------- */
    return (
        <main className="min-h-screen  px-4 py-8 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <AiSummarizerHeader />

                <div className="grid items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
                    {/* Upload panel */}
                    <AiSummarizerUploadPanel inputRef={inputRef}
                        selectFile={selectFile}
                        preview={preview}
                        dragging={dragging}
                        loading={loading}
                        clearSelection={clearSelection}
                        setDragging={setDragging}
                        file={file}
                        handleGenerate={handleGenerate}
                        savedMaterials={savedMaterials}
                        material={material}
                        openMaterial={openMaterial}
                        handleDelete={handleDelete} />

                    {/* Generated material panel */}
                    <section className="min-w-0">
                        {error && (
                            <GeneratedMaterialError error={error} />
                        )}

                        {loading ? (
                            <AiSummarizerLoader />
                        ) : !material ? (
                            <CreateMaterialText />
                        ) : (
                            <div className="space-y-5">
                                {/* Material heading */}
                                <MaterialHeading
                                    material={material}
                                    flashcards={flashcards}
                                    definitions={definitions}
                                    keywords={keywords}
                                    clearSelection={clearSelection} />

                                {/* Navigation tabs */}
                                <MaterialNavigationTabs
                                    tabs={tabs}
                                    setActiveTab={setActiveTab}
                                    activeTab={activeTab}
                                />

                                {/* Flashcards */}
                                {activeTab === "flashcards" && (
                                    <FlashCards
                                        card={card}
                                        cardIndex={cardIndex}
                                        flashcards={flashcards}
                                        setShowAnswer={setShowAnswer}
                                        showAnswer={showAnswer}
                                        moveCard={moveCard}
                                        restartCards={restartCards}
                                    />
                                )}

                                {/* Definitions */}
                                {activeTab === "definitions" && (
                                    <Definitions definitions={definitions} />
                                )}

                                {/* Keywords */}
                                {activeTab === "keywords" && (
                                    <Keywords keywords={keywords} />
                                )}

                                {/* Summary */}
                                {activeTab === "summary" && (
                                    <Summary summary={material.summary} />
                                )}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}



export default AiSummarizer;
