
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const app = express();

// Middleware
const allowedOrigins = [
  "http://localhost:5173",
  "https://nexora-frontend-esxin.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(express.json());

// Temporary user storage
let users = []

// Add default demo account
async function createDemoUser() {

    const hashedPassword = await bcrypt.hash(
        process.env.MOCK_PASSWORD,
        10
    );

    users.push({
        name: "Demo User",
        email: process.env.MOCK_EMAIL.toLowerCase(),
        password: hashedPassword
    });

}

createDemoUser();

// Home route
app.get("/", (req, res) => {

    res.send("Nexora Backend Server is Running!");

});

// CREATE ACCOUNT API
app.post("/api/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check empty fields
        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid email."
            });

        }

        // Validate password
        if (password.length < 6) {

            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });

        }

        // Check existing email
        const existingUser = users.find(
            user => user.email === email.trim().toLowerCase()
        );

        if (existingUser) {

            return res.status(409).json({
                success: false,
                message: "Email already registered. Please login."
            });

        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        };

        users.push(newUser);

        return res.status(201).json({
            success: true,
            message: "Account created successfully!"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });

    }

});

// LOGIN API
app.post("/api/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });

        }

        // Find registered user
        const user = users.find(
            user => user.email === email.trim().toLowerCase()
        );

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }

        // Compare password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }

        return res.status(200).json({

            success: true,

            message: "Login successful!",

            user: {
                name: user.name,
                email: user.email
            }

        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });

    }

});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Nexora server running on port ${PORT}`);

});
