import React from 'react';

const QuestionsTab = ({ activeTab, handleActiveTab }) => {
    return (
        <div className="flex gap-10">
            {/* next and prev classes tab */}
            <div className="tabs tabs-border mb-10">
                <input
                    type="radio"
                    name="my_tabs_2"
                    checked={activeTab === "questions"}
                    onChange={() => handleActiveTab("questions")}
                    className="tab"
                    aria-label="Questions" />

                <input
                    type="radio"
                    name="my_tabs_2"
                    checked={activeTab === "my_questions"}
                    onChange={() => handleActiveTab("my_questions")}
                    className="tab"
                    aria-label="My Questions"
                />

            </div>

        </div>
    );
};

export default QuestionsTab;