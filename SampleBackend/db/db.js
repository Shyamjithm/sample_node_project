import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/tracker";
        await mongoose.connect(mongoUri);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log(error);
    }
};

export default connectDb;