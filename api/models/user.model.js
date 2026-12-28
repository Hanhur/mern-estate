import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    avatar: {
        type: String,
        default: "https://media.istockphoto.com/id/2200526153/vector/simple-user-avatar-symbol-with-dark-circle-background.jpg?s=612x612&w=0&k=20&c=gTdEP9HWwE7LYSVYBFv4sE6syuvGm9hmK4lOCGQDLJI="
    },
}, {timestamps: true});

const User = mongoose.model("User", userSchema);

export default User;