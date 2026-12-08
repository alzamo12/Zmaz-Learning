
import app from "./app.js";
import { dbConnect, getCollection } from "./config/db.js";
import config from "./config/env.js";
import { createIndexes } from "./config/index.js";
// import {db} from "./config/db.js";
const PORT = config.port || 5000;

const startServer = async () => {
    try {
        await dbConnect();
        await createIndexes()
        // console.log(tasksCollection)
        const tasksCollection = await getCollection("expenses");
        const indexes = await tasksCollection.listIndexes().toArray();
        console.log("Current indexes on tasks collection:", indexes);


        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        })
    } catch (error) {
        console.error("Server startup failed", error);
        process.exit(1);
    }
};

if (!process.env.VERCEL) {
    startServer();
}

// vercel serverless handler
const handler = async (req, res) => {
    try {
        await dbConnect();
        return app(req, res);
    } catch (error) {
        console.error("Request Initialization failed", error);
        return res.status(503).json({
            success: false,
            message: "Service temporarily unavailable."
        })
    }
};

export default handler;