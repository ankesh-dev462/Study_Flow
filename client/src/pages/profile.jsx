
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Profile() {

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    if (!user) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2 text-secondary">
                    Loading profile...
                </p>
            </div>
        );
    }

    const initials = user.full_name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="container-fluid py-4">

            {/* Page Heading */}
            <div className="mb-4">
                <h3 className="fw-bold mb-1">My Profile</h3>
                <p className="text-secondary mb-0">
                    Manage your personal information and account.
                </p>
            </div>

            <div className="row g-4">

                {/* Profile Card */}
                <div className="col-lg-4">

                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body text-center p-4">

                            {/* Avatar */}
                            <div
                                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: "50px",
                                    height: "50px",
                                    fontSize: "25px",
                                    fontWeight: "bold"
                                }}
                            >
                                {initials || "U"}
                            </div>

                            <h4 className="fw-bold mb-1">
                                {user.full_name}
                            </h4>

                            <p className="text-secondary mb-3">
                                {user.email}
                            </p>

                            <span className="badge bg-success-subtle text-success px-3 py-2">
                                <i className="bi bi-check-circle-fill me-1"></i>
                                Active Account
                            </span>

                            <hr className="my-4" />

                            <div className="text-start">
                                <p className="text-secondary small mb-1">
                                    USER ID
                                </p>

                                <h6 className="fw-semibold">
                                    #{user.user_id}
                                </h6>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Account Information */}
                <div className="col-lg-8">

                    <div className="card border-0 shadow-sm rounded-4 mb-4">

                        <div className="card-body p-4">

                            <h5 className="fw-bold mb-4">
                                <i className="bi bi-person-circle me-2 text-primary"></i>
                                Personal Information
                            </h5>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label className="form-label text-secondary small">
                                        Full Name
                                    </label>

                                    <div className="form-control bg-light">
                                        {user.full_name}
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label text-secondary small">
                                        Email Address
                                    </label>

                                    <div className="form-control bg-light">
                                        {user.email}
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label text-secondary small">
                                        User ID
                                    </label>

                                    <div className="form-control bg-light">
                                        {user.user_id}
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label text-secondary small">
                                        Account Status
                                    </label>

                                    <div className="form-control bg-light text-success">
                                        Active
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>

                    {/* Account Settings */}
                    <div className="card border-0 shadow-sm rounded-4">

                        <div className="card-body p-4">

                            <h5 className="fw-bold mb-4">
                                <i className="bi bi-gear me-2 text-primary"></i>
                                Account Settings
                            </h5>

                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">

                                <div>
                                    <h6 className="fw-semibold mb-1">
                                        Account Security
                                    </h6>

                                    <p className="text-secondary small mb-0">
                                        Your account is protected by authentication.
                                    </p>
                                </div>

                                <span className="badge bg-success-subtle text-success">
                                    Protected
                                </span>

                            </div>

                            <hr />

                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">

                                <div>
                                    <h6 className="fw-semibold mb-1">
                                        Logout
                                    </h6>

                                    <p className="text-secondary small mb-0">
                                        Sign out from your Study Flow account.
                                    </p>
                                </div>

                                <button
                                    className="btn btn-outline-danger"
                                    onClick={handleLogout}
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>

                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Profile;
