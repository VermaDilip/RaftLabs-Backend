import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config(); // Load .env variables

// *============================================|| Rate Limiting Middleware ||============================================* //
const windowMinutes = parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES) || 15;
const maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100;

export const apiLimiter = rateLimit({
  windowMs: windowMinutes * 60 * 1000, // convert minutes to milliseconds
  max: maxRequests, // max requests per IP in window
  message: {
    success: false,
    message: `Too many requests from this IP, please try again later`,
  },
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false,  // Disable `X-RateLimit-*` headers
});
export default apiLimiter;