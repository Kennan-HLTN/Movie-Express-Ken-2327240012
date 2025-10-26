import mongoose from "mongoose";

const database = async()=>{
    try {
        console.log("Connecting to database...");

        const response = await mongoose.connect("mongodb://127.0.0.1:27017/ken?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.8");

        console.log("Connected to database successfully")
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

export default database