import { ImageIcon, LoaderCircle, Sparkles, Trash2, Upload, X } from 'lucide-react';

const AiSummarizerUploadPanel = ({ inputRef, selectFile, preview, dragging, loading, clearSelection, setDragging, file, handleGenerate, savedMaterials, material, openMaterial, handleDelete }) => {
    return (
        <aside className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary">
                <h2 className="mb-4 font-semibold">Upload a textbook page</h2>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(event) => {
                        selectFile(event.target.files?.[0]);
                        event.target.value = "";
                    }}
                />

                {!preview ? (
                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => inputRef.current?.click()}
                        onDragOver={(event) => {
                            event.preventDefault();
                            setDragging(true);
                        }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={(event) => {
                            event.preventDefault();
                            setDragging(false);
                            selectFile(event.dataTransfer.files?.[0]);
                        }}
                        className={`flex min-h-52 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${dragging
                            ? "border-sky-500 bg-sky-50 dark:bg-sky-950"
                            : "border-slate-300 hover:border-sky-400 dark:border-slate-700"
                            }`}
                    >
                        <div className="mb-4 rounded-xl bg-sky-100 p-3 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
                            <Upload size={25} />
                        </div>

                        <span className="font-semibold">Click or drop an image</span>

                        <span className="mt-2 text-xs text-slate-500">
                            JPG, PNG, or WebP · Max 8 MB
                        </span>
                    </button>
                ) : (
                    <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                        <img
                            src={preview}
                            alt="Selected textbook page"
                            className="max-h-80 w-full bg-slate-100 object-contain dark:bg-slate-800"
                        />

                        <button
                            type="button"
                            aria-label="Remove selected image"
                            disabled={loading}
                            onClick={clearSelection}
                            className="absolute right-2 top-2 rounded-lg bg-white p-2 text-slate-700 shadow hover:bg-slate-100 disabled:opacity-50"
                        >
                            <X size={17} />
                        </button>
                    </div>
                )}

                {file && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <ImageIcon size={16} />
                        <span className="min-w-0 flex-1 truncate">{file.name}</span>
                        <span className="shrink-0 text-xs">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                    </div>
                )}

                <button
                    type="button"
                    disabled={!file || loading}
                    onClick={handleGenerate}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? (
                        <>
                            <LoaderCircle className="animate-spin" size={19} />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles size={18} />
                            Generate study material
                        </>
                    )}
                </button>

                <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                    AI-generated content can contain mistakes. Review important
                    facts and formulas.
                </p>
            </section>

            {/* Previously generated materials */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-transparent dark:border-primary shadow-md shadow-primary">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold">Your library</h2>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {savedMaterials.length}
                    </span>
                </div>

                {savedMaterials.length === 0 ? (
                    <p className="text-sm leading-6 text-slate-500">
                        Your generated study materials will appear here.
                    </p>
                ) : (
                    <div className="space-y-2">
                        {savedMaterials.map((item) => (
                            <div
                                key={item._id}
                                className={`flex items-center gap-2 rounded-xl border p-3 ${material?._id === item._id
                                    ? "border-sky-400 bg-sky-50 dark:bg-sky-950/50"
                                    : "border-slate-200 dark:border-slate-800"
                                    }`}
                            >
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => openMaterial(item)}
                                    className="min-w-0 flex-1 text-left disabled:opacity-60"
                                >
                                    <p className="truncate text-sm font-medium">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 truncate text-xs text-slate-500">
                                        {item.subject}
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    disabled={loading}
                                    aria-label={`Delete ${item.title}`}
                                    onClick={() => handleDelete(item._id)}
                                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:hover:bg-red-950"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </aside>
    );
};

export default AiSummarizerUploadPanel;