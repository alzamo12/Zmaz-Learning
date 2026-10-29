import React, { useState } from 'react';
import useInputStyles from "../../hooks/useInputStyles";
import subTopics from "../../data/subTopics.json";
import chapters from "../../data/chapters.json";
import questionTypes from "../../data/questionTypes.json";
import subjects from "../../data/subjects.json";
import CreatableSelect from "react-select/creatable";

const languages = [
    { value: "english", label: "English" },
    { value: "bangla", label: "Bangla" },
];
const HSCNoteGenForm = () => {
    const [subject, setSubject] = useState(null);
    const [level, setLevel] = useState(null);
    const [chapter, setChapter] = useState(null);
    const [language, setLanguage] = useState(null);
    const [type, setType] = useState(null);
    const [isQuestionFormType, setIsQuestionFormType] = useState(null);
    const [subTopic, setSubTopic] = useState(null);
    const [questionLevels, setQuestionLevels] = useState(null);
    const [userClass, setUserClass] = useState('ssc');
    const customStyles = useInputStyles();
    const isDisabled = !subject || !level || !chapter || !subTopic;

    return (

        <div className="w-full mx-auto bg-base-100 grid grid-cols-1 lg:grid-cols-2 gap-5 dark:text-white">

            {/* Subject */}
            <div className="mb-4 w-full">
                <label className="block mb-2 font-medium">Subject</label>
                <CreatableSelect
                    styles={customStyles}
                    options={subjects}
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
                    options={questionLevels}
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
                    options={subject ? chapters[subject.value] || [] : []}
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
                    options={
                        subject && chapter
                            ? subTopics[subject.value]?.[chapter.value] || []
                            : []
                    }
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

    );
};

export default HSCNoteGenForm;