
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

function Register() {

    const navigate = useNavigate();

    // Store form values
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Store error and success messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle registration
    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        // Check empty fields
        if (
            !name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Password validation
        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        // Confirm password validation
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {

            setLoading(true);

            // Send registration details to backend
            const response = await axios.post(
                `${API_URL}/api/register`,
                {
                    name,
                    email,
                    password
                }
            );

            if (response.data.success) {

                setSuccess("Account created successfully!");

                // Redirect to Login page
                setTimeout(() => {
                    navigate("/");
                }, 1200);

            }

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="brand">

                    <h1>NEXORA</h1>

                    <p>Create Account</p>

                    <span>Join us and start your journey.</span>

                </div>

                <form onSubmit={handleRegister}>

                    {/* Name */}
                    <div className="input-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                    </div>

                    {/* Email */}
                    <div className="input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </div>

                    {/* Password */}
                    <div className="input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                    </div>

                    {/* Confirm Password */}
                    <div className="input-group">

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                        />

                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {/* Success Message */}
                    {success && (
                        <p className="success-message">
                            {success}
                        </p>
                    )}

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="register-footer">

                    Already have an account?

                    <Link to="/">
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;
