// middlewares/validateDoubt.js
export const validateDoubt = (req, res, next) => {
    const { question, history = [] } = req.body;

    if (typeof question !== "string" || !question.trim()) {
        return res.status(400).json({ success: false, message: "Please write your question" });
    }
    if (question.length > 1000) {
        return res.status(400).json({ success: false, message: "Question is too long (max 1000 characters)" });
    }
    if (!Array.isArray(history) || history.length > 20) {
        return res.status(400).json({ success: false, message: "Invalid conversation history" });
    }
    const badItem = history.some(
        (m) => !["user", "model"].includes(m?.role) || typeof m?.text !== "string" || m.text.length > 4000
    );
    if (badItem) {
        return res.status(400).json({ success: false, message: "Invalid conversation history" });
    }
    next();
};

// module.exports = validateDoubt;
// export default validateDoubt