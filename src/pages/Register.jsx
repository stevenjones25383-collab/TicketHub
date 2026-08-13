import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import PosterWall from "../components/PosterWall";
import { LOGIN_POSTERS } from "../data/movies";
import "../App.css";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        // Validate name
        if (!name.trim()) {
            setError("Please enter your name.");
            return;
        }

        // Validate email
        if (!email.trim()) {
            setError("Please enter your email.");
            return;
        }

        // Validate password
        if (!password) {
            setError("Please enter a password.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        // Confirm password
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {

            const response = await API.post(
                "/users/register",
                {
                    name: name.trim(),
                    email: email.trim(),
                    password: password,
                    role: "USER"
                }
            );

            console.log(
                "Registration successful:",
                response.data
            );

            setSuccess(
                "Account created successfully! Redirecting to login..."
            );

            // Clear form
            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

            // Go to login after registration
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {

            console.error(
                "Registration error:",
                error
            );

            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Registration failed. Please try again."
                );

            } else {

                setError(
                    "Unable to connect to the Spring Boot server."
                );
            }

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="login-page cinematic-auth">

            <PosterWall posters={[...LOGIN_POSTERS].reverse()} className="login-poster-wall" />
            <div className="cinematic-overlay" />

            <div className="login-container">

                <div className="login-header">

                    <h1>
                        🎟️ TicketHub
                    </h1>

                    <h2>
                        Create Your Account
                    </h2>

                    <p>
                        Register to start booking amazing events.
                    </p>

                </div>


                <form onSubmit={handleRegister}>

                    {error && (
                        <div className="error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="success">
                            {success}
                        </div>
                    )}


                    <div className="form-group">

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            placeholder="Enter your name"
                            autoComplete="name"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="Enter your email"
                            autoComplete="email"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Create a password"
                            autoComplete="new-password"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                        />

                    </div>


                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Create Account"}

                    </button>

                </form>


                <div className="login-footer">

                    <p>
                        Already have an account?
                    </p>

                    <Link to="/login">
                        Login
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Register;
