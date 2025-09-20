import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const db = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log(
            `DB connected: ${db.connection.host}, ${db.connection.name}`
        );
    } catch (error) {
        console.log(error);
    }
};

export default connectDB; 
