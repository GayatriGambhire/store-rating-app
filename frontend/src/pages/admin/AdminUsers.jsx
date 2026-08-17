import { useEffect, useState } from "react";
import axios from "axios";

function AdminUsers() {
    const [users, setUsers] = useState([]);

    const [filters, setFilters] = useState({
        name: "",
        email: "",
        address: "",
        role: "",
    });

    const [sortBy, setSortBy] = useState("name");
    const [order, setOrder] = useState("asc");

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER",
    });

    const token = localStorage.getItem("token");

    // =========================
    // FETCH USERS
    // =========================

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/api/admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    params: {
                        name: filters.name || undefined,
                        email: filters.email || undefined,
                        address: filters.address || undefined,
                        role: filters.role || undefined,
                        sortBy,
                        order,
                    },
                }
            );

            setUsers(response.data.users || []);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to load users."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [sortBy, order, filters.role]);

    // =========================
    // CREATE USER
    // =========================

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            await axios.post(
                "http://localhost:5000/api/admin/users",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage(
                `${formData.role} created successfully.`
            );

            setFormData({
                name: "",
                email: "",
                password: "",
                address: "",
                role: "USER",
            });

            fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to create user."
            );
        }
    };

    // =========================
    // FILTER
    // =========================

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchUsers();
    };

    const clearFilters = () => {
        setFilters({
            name: "",
            email: "",
            address: "",
            role: "",
        });

        setSortBy("name");
        setOrder("asc");
    };

    // =========================
    // LOGOUT
    // =========================

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <div className="container-fluid p-4">

            {/* ================= HEADER ================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        User Management
                    </h2>

                    <p className="text-muted mb-0">
                        Create, search, filter and sort users
                    </p>
                </div>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-outline-primary"
                        onClick={() =>
                            (window.location.href =
                                "/admin/dashboard")
                        }
                    >
                        Dashboard
                    </button>

                    <button
                        className="btn btn-outline-danger"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* ================= MESSAGES ================= */}

            {message && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* ================= ADD USER ================= */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Add User / Owner / Admin
                    </h5>

                    <form onSubmit={handleCreateUser}>

                        <div className="row g-3">

                            {/* NAME */}

                            <div className="col-md-6">

                                <label className="form-label">
                                    Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter full name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    minLength="20"
                                    maxLength="60"
                                    required
                                />

                                <small className="text-muted">
                                    20–60 characters
                                </small>

                            </div>

                            {/* EMAIL */}

                            <div className="col-md-6">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={formData.email}
                                    onChange={handleFormChange}
                                    required
                                />

                            </div>

                            {/* PASSWORD */}

                            <div className="col-md-6">

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="8–16 characters"
                                    value={formData.password}
                                    onChange={handleFormChange}
                                    minLength="8"
                                    maxLength="16"
                                    required
                                />

                                <small className="text-muted">
                                    Must contain uppercase and
                                    special character
                                </small>

                            </div>

                            {/* ROLE */}

                            <div className="col-md-6">

                                <label className="form-label">
                                    Role
                                </label>

                                <select
                                    name="role"
                                    className="form-select"
                                    value={formData.role}
                                    onChange={handleFormChange}
                                >
                                    <option value="USER">
                                        USER
                                    </option>

                                    <option value="OWNER">
                                        OWNER
                                    </option>

                                    <option value="ADMIN">
                                        ADMIN
                                    </option>

                                </select>

                            </div>

                            {/* ADDRESS */}

                            <div className="col-12">

                                <label className="form-label">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    className="form-control"
                                    placeholder="Enter address"
                                    value={formData.address}
                                    onChange={handleFormChange}
                                    maxLength="400"
                                    required
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary mt-3"
                        >
                            <i className="bi bi-person-plus me-2"></i>
                            Create User
                        </button>

                    </form>

                </div>

            </div>

            {/* ================= FILTERS ================= */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Search & Filter Users
                    </h5>

                    <form onSubmit={handleSearch}>

                        <div className="row g-3">

                            {/* NAME */}

                            <div className="col-md-3">

                                <label className="form-label">
                                    Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Search name"
                                    value={filters.name}
                                    onChange={handleFilterChange}
                                />

                            </div>

                            {/* EMAIL */}

                            <div className="col-md-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    name="email"
                                    className="form-control"
                                    placeholder="Search email"
                                    value={filters.email}
                                    onChange={handleFilterChange}
                                />

                            </div>

                            {/* ADDRESS */}

                            <div className="col-md-3">

                                <label className="form-label">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    className="form-control"
                                    placeholder="Search address"
                                    value={filters.address}
                                    onChange={handleFilterChange}
                                />

                            </div>

                            {/* ROLE */}

                            <div className="col-md-3">

                                <label className="form-label">
                                    Role
                                </label>

                                <select
                                    name="role"
                                    className="form-select"
                                    value={filters.role}
                                    onChange={handleFilterChange}
                                >

                                    <option value="">
                                        All Roles
                                    </option>

                                    <option value="USER">
                                        USER
                                    </option>

                                    <option value="OWNER">
                                        OWNER
                                    </option>

                                    <option value="ADMIN">
                                        ADMIN
                                    </option>

                                </select>

                            </div>

                            {/* SORT BY */}

                            <div className="col-md-4">

                                <label className="form-label">
                                    Sort By
                                </label>

                                <select
                                    className="form-select"
                                    value={sortBy}
                                    onChange={(e) =>
                                        setSortBy(e.target.value)
                                    }
                                >

                                    <option value="name">
                                        Name
                                    </option>

                                    <option value="email">
                                        Email
                                    </option>

                                    <option value="address">
                                        Address
                                    </option>

                                    <option value="role">
                                        Role
                                    </option>

                                </select>

                            </div>

                            {/* ORDER */}

                            <div className="col-md-4">

                                <label className="form-label">
                                    Order
                                </label>

                                <select
                                    className="form-select"
                                    value={order}
                                    onChange={(e) =>
                                        setOrder(e.target.value)
                                    }
                                >

                                    <option value="asc">
                                        Ascending
                                    </option>

                                    <option value="desc">
                                        Descending
                                    </option>

                                </select>

                            </div>

                            {/* SEARCH */}

                            <div className="col-md-2 d-flex align-items-end">

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    <i className="bi bi-search me-2"></i>
                                    Search
                                </button>

                            </div>

                            {/* CLEAR */}

                            <div className="col-md-2 d-flex align-items-end">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary w-100"
                                    onClick={clearFilters}
                                >
                                    Clear
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

            {/* ================= USERS TABLE ================= */}

            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h5 className="fw-bold mb-0">
                            All Users
                        </h5>

                        <span className="text-muted">
                            {users.length} users
                        </span>

                    </div>

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            ></div>

                            <p className="text-muted mt-2">
                                Loading users...
                            </p>

                        </div>

                    ) : users.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-people fs-1 text-muted"></i>

                            <p className="text-muted mt-2">
                                No users found.
                            </p>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>
                                    <tr>

                                        <th>ID</th>

                                        <th>Name</th>

                                        <th>Email</th>

                                        <th>Address</th>

                                        <th>Role</th>

                                    </tr>
                                </thead>

                                <tbody>

                                    {users.map((user) => (

                                        <tr key={user.id}>

                                            <td>
                                                {user.id}
                                            </td>

                                            <td className="fw-semibold">
                                                {user.name}
                                            </td>

                                            <td>
                                                {user.email}
                                            </td>

                                            <td>
                                                {user.address}
                                            </td>

                                            <td>

                                                <span className="badge bg-secondary">
                                                    {user.role}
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

export default AdminUsers;