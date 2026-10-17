
import app from "./app.js";
import { dbConnect } from "./config/db.js";
import config from "./config/env.js";

const PORT = config.port || 5000;

const startServer = async () => {
    try {
        // connect mongodb first
        await dbConnect();

        // then start express

        if (!process.env.VERCEL) {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        }

    } catch (err) {
        console.error("Server startup failed", err);
    }
};

startServer();

export default app;


// export default app;


// import app from "./app.js";
// import { dbConnect } from "./config/db.js";
// import config from "./config/env.js";

// const PORT = config.port || 5000;

// let dbConnectionPromise;

// const connectDatabase = () => {
//     if (!dbConnectionPromise) {
//         dbConnectionPromise = dbConnect().catch((error) => {
//             dbConnectionPromise = null;
//             throw error;
//         });
//     }

//     return dbConnectionPromise;
// };

// // Vercel needs the Express app exported.
// export default app;

// // Local development only
// if (!process.env.VERCEL) {
//     const startServer = async () => {
//         try {
//             await connectDatabase();

//             app.listen(PORT, () => {
//                 console.log(`Server running on port ${PORT}`);
//             });
//         } catch (error) {
//             console.error("Server startup failed:", error);
//             process.exit(1);
//         }
//     };

//     startServer();
// }