
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import { AuthContext } from "../context/AuthContext";

function GoogleAuthButton() {

    const { googleLogin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // When Google authentication succeeds
    const handleGoogleSuccess = async (credentialResponse) => {

        try {
            setError("");
            setLoading(true);

            const response = await googleLogin(
                credentialResponse.credential
            );

            if (response.success) {
                navigate("/", { replace: true });
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Google authentication failed"
            );

        } finally {
            setLoading(false);
        }
    };

    // When Google authentication fails
    const handleGoogleError = () => {
        setError("Google login failed. Please try again.");
    };

    return (
        <div className="mt-3">

            {/* OR separator */}
            <div className="d-flex align-items-center gap-3 my-3">
                <hr className="flex-grow-1" />

                <span className="text-secondary small">
                    OR
                </span>

                <hr className="flex-grow-1" />
            </div>

            {/* Google Button */}
            <div className="d-flex justify-content-center">

                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    text="continue_with"
                    theme="outline"
                    shape="rectangular"
                    size="large"
                    width="320"
                />

            </div>

            {loading && (
                <div className="text-center mt-3">
                    <div className="spinner-border spinner-border-sm text-primary">
                    </div>

                    <span className="ms-2 text-secondary">
                        Signing in with Google...
                    </span>
                </div>
            )}

            {error && (
                <div className="alert alert-danger mt-3 py-2">
                    {error}
                </div>
            )}

        </div>
    );
}

export default GoogleAuthButton;
