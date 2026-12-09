
import { Register } from "../model/Register.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER API
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check whether user already exists
        let user = await Register.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password
        let pass = await bcrypt.hash(password, 10);

        // Create new user
        let newuser = await Register.create({
            name,
            email,
            password: pass
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: newuser._id,
                name: newuser.name,
                email: newuser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// LOGIN API
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        let user = await Register.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User does not exist"
            });
        }

        // Compare password
        let match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {
            return res.status(400).json({
                message: "Password or email is incorrect"
            });
        }

        // Generate JWT token
        let token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        // Store JWT in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        res.status(200).json({
            message: "User logged in successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
