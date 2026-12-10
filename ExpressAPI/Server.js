import express from "express";
import mongoose from "mongoose";
import env from "dotenv";

env.config();

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://sowbarnika:sowbarnika17@cluster0.anyztjg.mongodb.net/")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
});

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});   


/*import app from './App.js'
app.listen(5000, () => {
console.log('Server running on port 5000')
})*/