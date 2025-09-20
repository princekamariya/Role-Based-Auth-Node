import mongoose from "mongoose";

const usersSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            unique: true,
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            required: true,
            enum: ["admin", "manager", "user"],
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", usersSchema);
export default User;
