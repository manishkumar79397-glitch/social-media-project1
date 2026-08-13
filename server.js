require('dotenv').config({ override: true });
const app = require("./src/app");
const connectDB = require("./src/db/db");

async function startServer() {
    try {
        await connectDB();
        app.listen(3000, () => {
            console.log("server is running on port 3000");
        });
    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
}

startServer();