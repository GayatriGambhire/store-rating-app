import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0,
    });

    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/admin/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setStats(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                        "Unable to load dashboard."
                );
            }
        };

        fetchDashboard();
    }, [token]);

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <div className="container-fluid p-4">

            {/* HEADER */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        Admin Dashboard
                    </h2>

                    <p className="text-muted mb-0">
                        Store Rating Management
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

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* STATISTICS */}

            <div className="row g-4 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between">

                                <div>
                                    <p className="text-muted mb-1">
                                        Total Users
                                    </p>

                                    <h2 className="fw-bold">
                                        {stats.totalUsers}
                                    </h2>
                                </div>

                                <i className="bi bi-people fs-1 text-primary"></i>

                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between">

                                <div>
                                    <p className="text-muted mb-1">
                                        Total Stores
                                    </p>

                                    <h2 className="fw-bold">
                                        {stats.totalStores}
                                    </h2>
                                </div>

                                <i className="bi bi-shop fs-1 text-success"></i>

                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between">

                                <div>
                                    <p className="text-muted mb-1">
                                        Total Ratings
                                    </p>

                                    <h2 className="fw-bold">
                                        {stats.totalRatings}
                                    </h2>
                                </div>

                                <i className="bi bi-star fs-1 text-warning"></i>

                            </div>

                        </div>
                    </div>
                </div>

            </div>

            {/* MANAGEMENT */}

            <div className="row g-4">

                {/* USERS */}

                <div className="col-md-6">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body p-4">

                            <i className="bi bi-people fs-1 text-primary"></i>

                            <h4 className="fw-bold mt-3">
                                User Management
                            </h4>

                            <p className="text-muted">
                                Create users, owners and admins.
                                Search and filter users by role.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    (window.location.href =
                                        "/admin/users")
                                }
                            >
                                Manage Users
                            </button>

                        </div>

                    </div>

                </div>

                {/* STORES */}

                <div className="col-md-6">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body p-4">

                            <i className="bi bi-shop fs-1 text-success"></i>

                            <h4 className="fw-bold mt-3">
                                Store Management
                            </h4>

                            <p className="text-muted">
                                Add stores, assign owners and
                                view store ratings.
                            </p>

                            <button
                                className="btn btn-success"
                                onClick={() =>
                                    (window.location.href =
                                        "/admin/stores")
                                }
                            >
                                Manage Stores
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;