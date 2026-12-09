
import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(
            'mongodb+srv://sowbarnika:sowbarnika17@cluster0.anyztjg.mongodb.net/mydatabase'
        );

        console.log('MongoDB Connected Successfully');
    }
    catch (error) {
        console.log('Database connection failed:', error.message);
    }
};

