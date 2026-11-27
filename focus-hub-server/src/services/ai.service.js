import { GoogleGenAI } from "@google/genai";
import config from "../config/env.js";
import { buildSystemPrompt } from "../prompt.js";
import { randomUUID } from "crypto";
import { getCollection } from "../config/db.js";

const ai = new GoogleGenAI({ apiKey: config.gemini_api_key });

export const generateQuestionsOrNotes = async (prompt) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            thinkingConfig: { thinkingBudget: 0 },
        }
    });
    return response.text;
};

export const generateSummarization = async (prompt, base64Image) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            {
                role: "user",
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            mimeType: "image/jpeg",
                            data: base64Image,
                        },
                    },
                ],
            },
        ],
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    title: { type: "STRING" },
                    subject: { type: "STRING" },
                    summary: { type: "STRING" },
                    flashcards: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                question: { type: "STRING" },
                                answer: { type: "STRING" },
                            },
                            required: ["question", "answer"],
                        },
                    },
                    definitions: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                term: { type: "STRING" },
                                meaning: { type: "STRING" },
                            },
                            required: ["term", "meaning"],
                        },
                    },
                    keywords: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                word: { type: "STRING" },
                                explanation: { type: "STRING" },
                            },
                            required: ["word", "explanation"],
                        },
                    },
                    warnings: {
                        type: "ARRAY",
                        items: { type: "STRING" },
                    },
                },
                required: [
                    "title",
                    "subject",
                    "summary",
                    "flashcards",
                    "definitions",
                    "keywords",
                    "warnings",
                ],
            },
        },
    });
    return response;
};

// const { ai, GEMINI_MODEL } = require("../config/gemini");

const MAX_HISTORY = 6;

// context fields come from the client: flatten and cap them so they can't smuggle instructions
const clean = (v, max = 80) =>
    String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export const solveDoubt = async ({ question, conversationId, context = {}, email }) => {
    const chatCollection = await getCollection("doubtChats");
    // const trimmed = history.slice(-MAX_HISTORY);
    // while (trimmed.length && trimmed[0].role !== "user") trimmed.shift(); // must start with a user turn

    // const contents = [
    //     ...trimmed.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    //     { role: "user", parts: [{ text: question }] },
    // ];

    const chatId = conversationId || randomUUID();
    const existingChat = await chatCollection.findOne({
        conversationId: chatId,
        userEmail: email
    });
    const history = existingChat?.messages?.map((msg) => ({
        role: msg.role,
        text: msg.text
    })) || [];

    const contents = [
        // Previous conversation history
        ...history.map(({ role, text }) => ({
            role,
            parts: [{ text }]
        })),

        // Current question
        {
            role: "user",
            parts: [{ text: question }]
        }
    ];

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
            systemInstruction: buildSystemPrompt({
                classLevel: clean(context.classLevel),
                subject: clean(context.subject),
                chapter: clean(context.chapter),
            }),
            temperature: 0.3, // low = fewer made-up facts
            maxOutputTokens: 1000,
            thinkingConfig: { thinkingBudget: 0 }, // 2.5-flash: stops thinking tokens eating the output budget. Remove if your model doesn't support it
        },
    });
    const answer = response.text?.trim();
    const title = question.trim().slice(0, 60)
    const now = new Date();

    const messages = [
        ...history,
        {
            role: "user",
            text: question.trim(),
            createdAt: now
        },
        {
            role: "model",
            text: answer || "",
            createdAt: now
        }
    ];

    await chatCollection.updateOne(
        { conversationId: chatId, email },
        {
            $set: {
                messages,
                context,
                updatedAt: now
            },
            $setOnInsert: {
                conversationId: chatId,
                email,
                title,
                createdAt: now
            }
        },
        { upsert: true }
    );
    // const used = incrementUsed(req.user.email);


    // const answer = response.text?.trim();
    if (!answer) throw new Error("EMPTY_AI_RESPONSE");
    return {
        answer,
        conversationId: chatId,
        title,
        context,
        createdAt: now,
        updatedAt: now
    }
};
