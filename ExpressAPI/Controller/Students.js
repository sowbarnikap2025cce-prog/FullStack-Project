
import cloudinary from "../Routes/Upload/Cloudinary.js";
import { Student } from "../model/Student.js";

export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            data: students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const createStudent = async (req, res) => {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "Students" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(file.buffer);
        });

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            image: result.secure_url
        });

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
