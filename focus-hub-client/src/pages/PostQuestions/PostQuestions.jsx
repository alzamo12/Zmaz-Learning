import QuestionForm from "../../features/questions/QuestionForm";
import QuestionFeed from "../../features/questions/QuestionFeed";
import { useState } from "react";
import QuestionsTab from "../../components/QuestionsTab/QuestionsTab";
import MyQuestions from "../../features/questions/MyQuestions";
import { useQuestions } from "../../features/questions/questionQueries";

export default function PostQuestions() {
    const [activeTab, setActiveTab] = useState("questions");
    
    const [className, setClassName] = useState("");
    const [subject, setSubject] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const { data, isPending, isError, error, isFetching } = useQuestions({
        className,
        subject,
        search,
        page,
        limit: 10,
    });

    const handleActiveTab = (activeTab) => {
        setActiveTab(activeTab);
    };



    return (
        <main className="mx-auto  px-4 py-8 sm:px-6 text-base-content">
            <QuestionsTab
                activeTab={activeTab}
                handleActiveTab={handleActiveTab}
            />

            {
                activeTab === "questions" ?
                    (
                        <div className="space-y-8">
                            <header>
                                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                                    ZMAZ Learning Community
                                </p>

                                <h1 className="mt-2 text-3xl font-bold text-base-content">
                                    Questions & Answers
                                </h1>

                                <p className="mt-2 text-slate-600 dark:text-slate-500">
                                    Ask questions, share knowledge, and help other students learn.
                                </p>
                            </header>

                            <QuestionForm />

                            <section className="space-y-4">
                                <h2 className="text-xl font-bold text-base-content">
                                    Recent questions
                                </h2>

                                <QuestionFeed
                                    className={className}
                                    setClassName={setClassName}
                                    subject={subject}
                                    setSubject={setSubject}
                                    searchInput={searchInput}
                                    setSearchInput={setSearchInput}
                                    search={search}
                                    setSearch={setSearch}
                                    page={page}
                                    setPage={setPage}
                                    data={data}
                                    isPending={isPending}
                                    isError={isError}
                                    error={error}
                                    isFetching={isFetching}
                                    isDeletable={false}

                                />
                            </section>
                        </div>
                    ) : activeTab === 'my_questions' && (
                        <MyQuestions />
                    )
            }

        </main>
    );
}