import Stripe from "stripe";
import config from "../config/env.js";

const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  throw new Error("STRIPE_SECRET_KEY is missing from the environment");
}
const stripe = new Stripe(secretKey);

export default stripe;