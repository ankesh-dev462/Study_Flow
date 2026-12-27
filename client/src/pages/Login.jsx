
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import GoogleAuthButton from "../components/GoogleAuthButton";

function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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
            const response = await login(formData);

            if (response.success) {
                navigate("/", { replace: true });
            } else {
                setError(response.message || "Login failed");
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid min-vh-100 bg-light d-flex align-items-center justify-content-center p-3">

            <div className="card border-0 shadow-lg rounded-3 overflow-hidden w-100"
                 style={{ maxWidth: "1050px" }}>

                <div className="row g-0">

                    {/* Left Branding Section */}
                    <div className="col-md-6 text-white p-5 d-flex flex-column justify-content-between"
                         style={{
                             background: "linear-gradient(145deg, #3730a3, #2563eb)",
                             minHeight: "600px"
                         }}>

                        <div>
                            <h3 className="fw-bold">
                                <i className="bi bi-journal-check me-2"></i>
                                Study Flow
                            </h3>
                        </div>

                        <div className="my-5">
                            <h1 className="fw-bold mb-4">
                                Organize your studies.
                                Achieve your goals.
                            </h1>

                            <p className="text-white-50 lh-lg">
                                Manage your subjects, track your tasks
                                and monitor your learning progress
                                — all in one place.
                            </p>

                            <div className="mt-4">
                                <p>
                                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                                    Smart Study Planning
                                </p>

                                <p>
                                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                                    Track Your Progress
                                </p>

                                <p>
                                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                                    Stay Organized
                                </p>
                            </div>
                        </div>

                        <small className="text-white-50">
                            Make every study session count.
                        </small>

                    </div>

                    {/* Right Login Section */}
                    <div className="col-md-6 p-4 p-lg-5 d-flex align-items-center">

                        <div className="w-100 mx-auto" style={{ maxWidth: "390px" }}>

                            <div className="mb-4">
                                <span className="text-primary fw-bold small">
                                    WELCOME BACK
                                </span>

                                <h2 className="fw-bold mt-2">
                                    Sign in to your account
                                </h2>

                                <p className="text-secondary">
                                    Enter your details to continue your learning journey.
                                </p>
                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    <i className="bi bi-exclamation-circle me-2"></i>
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Email Address
                                    </label>

                                    <div className="input-group">
                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-envelope"></i>
                                        </span>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control py-2"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Password
                                    </label>

                                    <div className="input-group">
                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-lock"></i>
                                        </span>

                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            className="form-control py-2"
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            autoComplete="current-password"
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2 fw-semibold"
                                    disabled={loading}
                                >
                                    {loading ? "Signing in..." : "Sign In"}
                                    {!loading && (
                                        <i className="bi bi-arrow-right ms-2"></i>
                                    )}
                                </button>

                            </form>

                            {/* Google Login */}
                            <GoogleAuthButton />

                            <div className="text-center mt-4">
                                <span className="text-secondary">
                                    Don't have an account?
                                </span>{" "}

                                <Link
                                    to="/signup"
                                    className="text-primary fw-semibold text-decoration-none"
                                >
                                    Create an account
                                </Link>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;
