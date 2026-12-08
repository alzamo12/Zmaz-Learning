import { getCollection } from "../config/db.js";

export const createIndexes = async () => {
    const usersCollection = getCollection("users");
    const tasksCollection = getCollection("tasks");
    const summarizationCollection = getCollection("summarizations");
    const expensesCollection = getCollection("expenses");
    const notesCollection = getCollection("notes");
    const classesCollection = getCollection("classes");
    const budgetsCollection = getCollection("budgets");

    await usersCollection.createIndex(
        { email: 1 },
        { unique: true }
    );

    // 1. Task scheduling and listing
    await tasksCollection.createIndex(
        {
            userEmail: 1,
            startTime: 1,
            endTime: 1
        },
        {
            name: "user_start_end_index",
        }
    );

    // 2. Monthly task filtering
    await tasksCollection.createIndex(
        {
            userEmail: 1,
            date: 1
        },
        {
            name: "user_date_index"
        }
    );

    // 3. Summarization indexing
    await summarizationCollection.createIndex(
        {
            email: 1,
            createdAt: -1
        }
    );

    // 4. Index for expenses collection
    await expensesCollection.createIndex(
        {
            userEmail: 1,
            budgetId: 1
        },
        {
            name: "email_1_budgetId_1_index"
        }
    )

    // 5. notes collection indexing

    // 5.1 -> without subject querying
    await notesCollection.createIndex(
        {
            userEmail: 1,
            createdAt: -1
        },
        {
            name: "userEmail_1_createdAt_-1_index"
        }
    )

    // 5.2 -> with subject
    await notesCollection.createIndex(
        {
            userEmail: 1,
            subject: 1,
            createdAt: -1
        },
        {
            name: "userEmail_1_subject_1_createdAt_-1_index"
        }
    )

    // // 6 classes collection indexing

    await classesCollection.createIndexes([
        // 1. Upcoming and previous classes
        {
            key: {
                userEmail: 1,
                endTime: 1
            },
            name: "userEmail_1_endTime_1"
        },

        // 2. Class schedule overlap checking
        {
            key: {
                userEmail: 1,
                startTime: 1
            },
            name: "userEmail_1_startTime_1"
        },

        // 3. Monthly dashboard classes
        {
            key: {
                userEmail: 1,
                date: 1
            },
            name: "userEmail_1_date_1"
        }
    ]);

    // 7. budget collection indexing
    await budgetsCollection.createIndex(
        {
            userEmail: 1,
            month: 1
        }
    );

    console.log("Indexes created successfully");
};