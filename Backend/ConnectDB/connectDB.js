import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MONGODB Connected Successfully ✅ !")
    } catch (error) {
        console.log("MONGODB Connection Failed ❌ !")
    }
}


export default connectDB