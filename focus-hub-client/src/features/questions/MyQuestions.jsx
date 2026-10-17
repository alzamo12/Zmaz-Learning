import React, { useState } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import LoadingSpinner from '../../components/Spinner/LoadingSpinner';
import QuestionFeed from './QuestionFeed';

const MyQuestions = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [className, setClassName] = useState("");
    const [subject, setSubject] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);


    const { data: myQuestions = [], isLoading, isPending, isError, error, isFetching } = useQuery({
        queryKey: ["my-questions", user, className, subject, search, page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/questions/my-questions?email=${user.email}&className=${className}&subject=${subject}&search=${search}&page=${page}`);
            return res.data
        }
    });

    if (isLoading || isPending || isFetching) {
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

                />
            </section>
        </div>
    );
};

export default MyQuestions;