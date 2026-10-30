import React, { useEffect, useState } from 'react';
import useInputStyles from "../../hooks/useInputStyles";
// import subTopics from "../../data/subTopics.json";
// import chapters from "../../data/chapters.json";
// import questionTypes from "../../data/questionTypes.json";
import subjects from "../../data/subjects.json";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";

const languages = [
    { value: "english", label: "English" },
    { value: "bangla", label: "Bangla" },
];
const HSCNoteGenForm = ({ formType, questionLevels, questionTypes, handleSubmit, retryAfter }) => {
    const [subject, setSubject] = useState(null);
    const [level, setLevel] = useState(null);
    const [chapter, setChapter] = useState(null);
    const [language, setLanguage] = useState(null);
    const [type, setType] = useState(null);
    const [isQuestionFormType, setIsQuestionFormType] = useState(null);
    const [subTopic, setSubTopic] = useState(null);
    // const [questionLevels, setQuestionLevels] = useState(null);
    // const [userClass, setUserClass] = useState('ssc');
    const customStyles = useInputStyles();
    const isDisabled = !subject || !level || !chapter || !subTopic;

    useEffect(() => {
        if (formType === 'questions') {
            setIsQuestionFormType(true)
            // const load = async () => {
            //     const module = await import(`../../data/questionLevels.json`);
            //     setQuestionLevels(module.default)
            // };
            // load()
        } else if (formType === "notes") {
            // load("noteLevels")
            setIsQuestionFormType(false);
            // const load = async () => {
            //     const module = await import("../../data/noteLevels.json");
            //     setQuestionLevels(module.default)
            // };
            // load()
        } else {
            throw new Error("Please give us a form type")
        }
    }, [formType])

    return (

        <div
        // className="w-full mx-auto bg-base-100 grid grid-cols-1 lg:grid-cols-2 gap-5 dark:text-white"
        >

            <div className="w-full mx-auto bg-base-100  grid grid-cols-1 lg:grid-cols-2  gap-5 dark:text-white">
                {/* Subject */}
                <div className="mb-4 w-full">
                    <label className="block mb-2 font-medium">Subject</label>
                    <CreatableSelect
                        styles={customStyles}
                        options={subjects || []}
                        value={subject}
                        onChange={setSubject}
                        placeholder="Select or type subject..."
                        formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                    />
                </div>

                {/* Level */}
                <div className="mb-4 w-full">
                    <label className="block mb-2 font-medium">Level</label>
                    <CreatableSelect
                        styles={customStyles}
                        options={questionLevels || []}
                        value={level}
                        onChange={setLevel}
                        placeholder="Select or type difficulty..."
                        formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                    />
                </div>

                {/* Chapter */}
                <div className="mb-4 w-full">
                    <label className="block mb-2 font-medium">Chapter</label>
                    <CreatableSelect
                        styles={customStyles}
                        options={[]}
                        value={chapter}
                        onChange={setChapter}
                        placeholder={
                            subject
                                ? "Select or type chapter..."
                                : "Select a subject first"
                        }
                        isDisabled={!subject}
                        formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                    />
                </div>

                {/* Subtopic */}
                <div className="mb-4 w-full">
                    <label className="block mb-2 font-medium">Sub Topic</label>
                    <CreatableSelect
                        styles={customStyles}
                        options={[]}
                        value={subTopic}
                        onChange={setSubTopic}
                        placeholder={
                            chapter
                                ? "Select or type subtopic..."
                                : "Select a chapter first"
                        }
                        isDisabled={!chapter || !subject}
                        formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                    />
                </div>

                {/* Question Type */}
                {isQuestionFormType && (
                    <div className="mb-4 w-full">
                        <label className="block mb-2 font-medium">
                            Question Type
                        </label>
                        <CreatableSelect
                            styles={customStyles}
                            options={questionTypes}
                            value={type}
                            onChange={setType}
                            placeholder="Select or type question type..."
                            formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                        />
                    </div>
                )}

                {/* Language */}
                <div className="mb-4 w-full">
                    <label className="block mb-2 font-medium">Language</label>
                    <CreatableSelect
                        styles={customStyles}
                        options={languages}
                        value={language}
                        onChange={setLanguage}
                        placeholder="Select or type language..."
                        formatCreateLabel={(inputValue) => `Use "${inputValue}"`}
                    />
                </div>


            </div>

            <button
                className={`w-full md:w-64 mt-4 bg-primary font-bold py-2 px-4 rounded text-black transition 
                       ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                    `}
                onClick={() => {
                    const data = { subject, chapter, level, subTopic, type, language, grade: 'HSC' };
                    handleSubmit(data);
                }}
                disabled={isDisabled}
            // disabled={isDisabled}
            >
                {retryAfter > 0 ?
                    <span>retry after {retryAfter} seconds</span>
                    :
                    formType === 'questions' ? 'Generate Questions' :
                        formType === 'notes' && 'Generate Notes'
                }
            </button>

        </div>

    );
};

export default HSCNoteGenForm;