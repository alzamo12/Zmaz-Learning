// middlewares/checkDoubtQuota.js
// const { DAILY_LIMIT, getUsed } = require("../services/doubtQuota.service");
import { DAILY_LIMIT, getUsed } from "../services/ai.doubtQuota.service.js";

export const checkDoubtQuota = (req, res, next) => {
  if (getUsed(req.user.email) >= DAILY_LIMIT) {
    return res.status(429).json({
      success: false,
      message: "You've used all your doubts for today. Come back tomorrow or upgrade!",
    });
  }
  next();
};

// module.exports = checkDoubtQuota;
