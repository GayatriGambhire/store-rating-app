import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ChangePassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const user = JSON.parse(
    localStorage.getItem("user")
);

const endpoint =
    user?.role === "OWNER"
        ? "http://localhost:5000/api/owner/change-password"
        : "http://localhost:5000/api/user/change-password";

await axios.put(
    endpoint,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage(
                "Password changed successfully."
            );

            setFormData({
                currentPassword: "",
                newPassword: "",
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to change password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h2 className="text-center fw-bold">
                    Change Password
                </h2>

                <p className="text-center text-muted mb-4">
                    Update your account password
                </p>

                {message && (
                    <div className="alert alert-success py-2">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger py-2">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">
                            Current Password
                        </label>

                        <input
                            type="password"
                            name="currentPassword"
                            className="form-control"
                            value={
                                formData.currentPassword
                            }
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            New Password
                        </label>

                        <input
                            type="password"
                            name="newPassword"
                            className="form-control"
                            placeholder="8-16 characters"
                            value={formData.newPassword}
                            onChange={handleChange}
                            minLength="8"
                            maxLength="16"
                            required
                        />

                        <small className="text-muted">
                            Must contain at least one
                            uppercase letter and one
                            special character.
                        </small>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading
                            ? "Updating..."
                            : "Change Password"}
                    </button>

                </form>

                <button
                    className="btn btn-link w-100 mt-2"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </div>

        </div>
    );
}

export default ChangePassword;