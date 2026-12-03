import mongoose from "mongoose";

const DB_CONNECTION = async () => {
    const DB_URL = process.env.MONGODB_URI;

    if (!DB_URL) {
        console.error("MONGODB_URI is missing. Add it to your .env file.");
        process.exit(1);
    }

    try {
        await mongoose.connect(DB_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

export default DB_CONNECTION;