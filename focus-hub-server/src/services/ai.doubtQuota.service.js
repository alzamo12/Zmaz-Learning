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