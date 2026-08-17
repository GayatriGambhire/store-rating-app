import { useEffect, useState } from "react";
import axios from "axios";

function OwnerDashboard() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/owner/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setData(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                        "Failed to load dashboard."
                );
            }
        };

        fetchDashboard();
    }, []);

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    if (error) {
        return (
            <div className="container p-4">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2 text-muted">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="container-fluid p-4">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        Store Owner Dashboard
                    </h2>

                    <p className="text-muted mb-0">
                        {data.store.name}
                    </p>
                </div>

                <button
                    className="btn btn-outline-danger"
                    onClick={logout}
                >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                </button>

            </div>

            {/* Store Information */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Store Information
                    </h5>

                    <div className="row">

                        <div className="col-md-4">
                            <p className="text-muted mb-1">
                                Store Name
                            </p>

                            <p className="fw-semibold">
                                {data.store.name}
                            </p>
                        </div>

                        <div className="col-md-4">
                            <p className="text-muted mb-1">
                                Email
                            </p>

                            <p className="fw-semibold">
                                {data.store.email}
                            </p>
                        </div>

                        <div className="col-md-4">
                            <p className="text-muted mb-1">
                                Address
                            </p>

                            <p className="fw-semibold">
                                {data.store.address}
                            </p>
                        </div>

                    </div>

                </div>

            </div>

            {/* Statistics */}

            <div className="row g-4 mb-4">

                <div className="col-md-6">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-center">

                                <div>
                                    <p className="text-muted mb-1">
                                        Average Rating
                                    </p>

                                    <h1 className="fw-bold mb-0">
                                        {data.averageRating}
                                        <small className="fs-5 text-muted">
                                            /5
                                        </small>
                                    </h1>
                                </div>

                                <i className="bi bi-star-fill fs-1 text-warning"></i>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-center">

                                <div>
                                    <p className="text-muted mb-1">
                                        Total Ratings
                                    </p>

                                    <h1 className="fw-bold mb-0">
                                        {data.totalRatings}
                                    </h1>
                                </div>

                                <i className="bi bi-people fs-1 text-primary"></i>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Users who rated */}

            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Users Who Rated Your Store
                    </h5>

                    {data.users.length === 0 ? (
                        <div className="text-center py-4">
                            <i className="bi bi-star fs-1 text-muted"></i>

                            <p className="text-muted mt-2">
                                No ratings yet.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">

                            <table className="table align-middle">

                                <thead>
                                    <tr>
                                        <th>User</th>
                                        <th>Email</th>
                                        <th>Rating</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {data.users.map((user) => (
                                        <tr key={user.userId}>

                                            <td className="fw-semibold">
                                                {user.name}
                                            </td>

                                            <td>
                                                {user.email}
                                            </td>

                                            <td>
                                                <span className="badge bg-warning text-dark">
                                                    <i className="bi bi-star-fill me-1"></i>
                                                    {user.rating}/5
                                                </span>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}

export default OwnerDashboard;