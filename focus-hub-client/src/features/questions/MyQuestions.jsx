import React, { useState } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import LoadingSpinner from '../../components/Spinner/LoadingSpinner';
import QuestionFeed from './QuestionFeed';
import Swal from 'sweetalert2';
import { toast } from "react-toastify"
const MyQuestions = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [className, setClassName] = useState("");
    const [subject, setSubject] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const queryClient = useQueryClient();


    const { data: myQuestions = [], isLoading, isPending, isError, error, isFetching } = useQuery({
        queryKey: ["my-questions", user, className, subject, search, page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/questions/my-questions?email=${user.email}&className=${className}&subject=${subject}&search=${search}&page=${page}`);
            return res.data
        }
    });

    const { mutateAsync: deleteQuestionAsync, isPending: isDeleteQuestionPending } = useMutation({
        mutationFn: async (id) => {
            console.log('this is id', id)
            const res = await axiosSecure.delete(`/questions/${id}`);
            return res.data
        },
        onSuccess: (data) => {
            console.log(data)
            if (data.data.deletedCount > 0) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Your question has been deleted successfully.",
                    icon: "success",
                    confirmButtonColor: "#0284C7",
                    background: document.documentElement.getAttribute("data-theme") === "dark"
                        ? "#1d232a"
                        : "#ffffff",
                    color: document.documentElement.getAttribute("data-theme") === "dark"
                        ? "#ffffff"
                        : "#0f172a",
                    customClass: {
                        popup: "rounded-2xl",
                        confirmButton: "rounded-lg px-5 py-2.5 font-semibold"
                    }
                });
                // QueryClient.invalidateQueries({ queryKey: ['my-questions', 'questions'] })
                queryClient.invalidateQueries(["my-questions", 'questions']);

            }
        },
        onError: (err) => {
            console.log(err)
            toast.error(err.message)
        }
    })

    const handleDeleteQuestion = (id) => {
        Swal.fire({
            title: "Delete this question?",
            text: "This question will be permanently removed. This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#0284C7",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, delete it",
            cancelButtonText: "Keep it",
            reverseButtons: true,
            background: document.documentElement.getAttribute("data-theme") === "dark"
                ? "#1d232a"
                : "#ffffff",
            color: document.documentElement.getAttribute("data-theme") === "dark"
                ? "#ffffff"
                : "#0f172a",
            customClass: {
                popup: "rounded-2xl",
                title: "text-xl font-bold",
                confirmButton: "rounded-lg px-5 py-2.5 font-semibold",
                cancelButton: "rounded-lg px-5 py-2.5 font-semibold"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                // Call your delete API here
                deleteQuestionAsync(id)

            }
        });
    }

    if (isLoading || isPending || isFetching || isDeleteQuestionPending) {
        return <LoadingSpinner />
    };

    console.log(myQuestions)

    return (
        <div>
            <section className="space-y-4">
                <h2 className="text-xl font-bold text-base-content">
                    My questions
                </h2>

                <QuestionFeed
                    handleDeleteQuestion={handleDeleteQuestion}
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
                    data={myQuestions?.data}
                    isPending={isPending}
                    isError={isError}
                    error={error}
                    isFetching={isFetching}
                    isDeletable={true}
                />
            </section>
        </div>
    );
};

export default MyQuestions;