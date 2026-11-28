
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;


function Login() {

    const navigate = useNavigate();

    // Store email and password
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Store error and loading messages
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Show or hide password
    const [showPassword, setShowPassword] = useState(false);

    // Handle form submission
    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");

        // 1. Check empty fields
        if (!email.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }

        // 2. Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // 3. Validate password length
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        // 4. Send login details to backend
        try {

            setLoading(true);

            const API_URL = import.meta.env.VITE_API_URL;

            const response = await axios.post(
                `${API_URL}/api/login`,
                {
                    email,
                    password
                }
            );

            if (response.data.success) {

                // Navigate to Dashboard
                navigate("/dashboard");

            }

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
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
                    <p>Welcome back!</p>
                    <span>Sign in to continue your journey.</span>
                </div>

                <form onSubmit={handleLogin}>

                    {/* Email Field */}
                    <div className="input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </div>

                    {/* Password Field */}
                    <div className="input-group">

                        <label>Password</label>

                        <div className="password-wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <div className="login-footer">

                    <p>Don't have an account?</p>

                    <Link to="/register">
                        Create Account
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Login;
