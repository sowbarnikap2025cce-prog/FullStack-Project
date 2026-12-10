
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    Name: String,
    Courses: [String],

    Age: {
        type: Number,
        min: 10,
        required: true
    },

    Address: {
        pin: Number,
        street: String
    },

    phone: {
        type: String,
        unique: true
    }
});

export const User = mongoose.model("User", userSchema);
