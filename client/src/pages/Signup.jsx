
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import GoogleAuthButton from "../components/GoogleAuthButton";

function Signup() {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await register(formData);

            if (response.success) {
                navigate("/", { replace: true });
            } else {
                setError(response.message || "Registration failed");
            }
        } catch (error) {
            setError(
                error.response?.data?.message || "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-4">
            <div
                className="card border-0 shadow-lg overflow-hidden w-100"
                style={{ maxWidth: "950px", borderRadius: "16px" }}
            >
                <div className="row g-0">

                    {/* Left Branding Section */}
                    <div
                        className="col-md-5 text-white d-flex flex-column justify-content-center p-5"
                        style={{
                            background: "linear-gradient(135deg, #0d6efd, #084298)",
                            minHeight: "600px",
                        }}
                    >
                        <h1 className="fw-bold mb-3">Study Flow</h1>

                        <h3 className="fw-semibold mb-3">
                            Start Your Learning Journey
                        </h3>

                        <p className="text-white-50">
                            Create your account and organize your studies,
                            manage tasks, and track your learning progress
                            in one place.
                        </p>

                        <div className="mt-4">
                            <div className="d-flex align-items-center mb-3">
                                <i className="bi bi-book fs-4 me-3"></i>
                                <span>Manage your subjects</span>
                            </div>

                            <div className="d-flex align-items-center mb-3">
                                <i className="bi bi-list-check fs-4 me-3"></i>
                                <span>Organize your study tasks</span>
                            </div>

                            <div className="d-flex align-items-center">
                                <i className="bi bi-graph-up-arrow fs-4 me-3"></i>
                                <span>Track your progress</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Signup Form */}
                    <div className="col-md-7 p-4 p-md-5">

                        <div className="mb-4">
                            <h3 className="fw-bold">Create Account</h3>
                            <p className="text-secondary">
                                Sign up to get started with Study Flow.
                            </p>
                        </div>

                        {error && (
                            <div className="alert alert-danger py-2">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            {/* Full Name */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="full_name"
                                    className="form-control form-control-lg"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control form-control-lg"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold">
                                    Password
                                </label>

                                <div className="input-group input-group-lg">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        className="form-control"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create a password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>
                                </div>
                            </div>

                            {/* Signup Button */}
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>
                        </form>

                        {/* Google Signup */}
                        <GoogleAuthButton />

                        {/* Login Link */}
                        <p className="text-center mt-4 mb-0 text-secondary">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="text-primary fw-semibold text-decoration-none"
                            >
                                Login
                            </Link>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;
