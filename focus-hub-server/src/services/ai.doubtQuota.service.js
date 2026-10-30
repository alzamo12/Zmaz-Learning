// services/doubtQuota.service.js
// In-memory placeholder. Resets on restart and breaks with multiple instances.
// Swap these two functions to your DB (same signatures) before launch.
export const DAILY_LIMIT = Number(process.env.DOUBT_DAILY_LIMIT || 10);
const usage = new Map();

const keyFor = (email) => {
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }); // YYYY-MM-DD
    return `${email}:${day}`;
};

export const getUsed = (email) => usage.get(keyFor(email)) || 0;

export const incrementUsed = (email) => {
    const used = getUsed(email) + 1;
    usage.set(keyFor(email), used);
    return used;
};