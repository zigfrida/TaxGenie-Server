import { CorsOptions } from "cors";

// const allowedOrigins = [
//     "http://localhost:3000",
//     "http://localhost:5173",
//     "https://dashboard.vapi.ai",
//     "https://baleful-eugenia-nonpractically.ngrok-free.dev",
// ];

// const isOriginAllowed = (origin?: string): boolean => {
//     if (!origin) return false;
//     else return allowedOrigins.includes(origin);
// };

export const corsOptions: CorsOptions = {
    // origin: (origin, callback) => {
    //     if (isOriginAllowed(origin)) return callback(null, true);
    //     callback(new Error("Origin not allowed by CORS"));
    // },
    origin: "*",
    methods: ["POST", "PUT", "PATCH", "GET", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "x-mandate-auth-token"],
    optionsSuccessStatus: 200,
};
