import { useEffect, useState } from "react";
import axios from "axios";

function AdminStores() {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        ownerId: "",
    });

    const [filters, setFilters] = useState({
        name: "",
        email: "",
        address: "",
    });

    const [sortBy, setSortBy] = useState("name");
    const [order, setOrder] = useState("asc");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    // =========================
    // FETCH STORES
    // =========================

    const fetchStores = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/api/admin/stores",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    params: {
                        name: filters.name || undefined,
                        email: filters.email || undefined,
                        address: filters.address || undefined,
                        sortBy,
                        order,
                    },
                }
            );

            setStores(response.data.stores || []);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to load stores."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStores();
    }, [sortBy, order]);

    // =========================
    // ADD STORE FORM
    // =========================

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

        try {
            await axios.post(
                "http://localhost:5000/api/admin/stores",
                {
                    name: formData.name,
                    email: formData.email,
                    address: formData.address,
                    ownerId: formData.ownerId
                        ? Number(formData.ownerId)
                        : null,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage("Store created successfully.");

            setFormData({
                name: "",
                email: "",
                address: "",
                ownerId: "",
            });

            fetchStores();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to create store."
            );
        }
    };

    // =========================
    // FILTERS
    // =========================

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchStores();
    };

    const clearFilters = () => {
        setFilters({
            name: "",
            email: "",
            address: "",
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
                        Store Management
                    </h2>

                    <p className="text-muted mb-0">
                        Add, search, filter and sort stores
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

            {/* ================= ADD STORE ================= */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Add New Store
                    </h5>

                    <form onSubmit={handleSubmit}>

                        <div className="row g-3">

                            <div className="col-md-6">

                                <label className="form-label">
                                    Store Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter store name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6">

                                <label className="form-label">
                                    Store Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter store email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-9">

                                <label className="form-label">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    className="form-control"
                                    placeholder="Enter store address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    maxLength="400"
                                    required
                                />

                            </div>

                            <div className="col-md-3">

                                <label className="form-label">
                                    Owner ID
                                </label>

                                <input
                                    type="number"
                                    name="ownerId"
                                    className="form-control"
                                    placeholder="Optional"
                                    value={formData.ownerId}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary mt-3"
                        >
                            <i className="bi bi-plus-circle me-2"></i>
                            Add Store
                        </button>

                    </form>

                </div>

            </div>

            {/* ================= SEARCH & FILTER ================= */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Search & Filter Stores
                    </h5>

                    <form onSubmit={handleSearch}>

                        <div className="row g-3">

                            <div className="col-md-4">

                                <label className="form-label">
                                    Store Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Search by name"
                                    value={filters.name}
                                    onChange={handleFilterChange}
                                />

                            </div>

                            <div className="col-md-4">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    name="email"
                                    className="form-control"
                                    placeholder="Search by email"
                                    value={filters.email}
                                    onChange={handleFilterChange}
                                />

                            </div>

                            <div className="col-md-4">

                                <label className="form-label">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    className="form-control"
                                    placeholder="Search by address"
                                    value={filters.address}
                                    onChange={handleFilterChange}
                                />

                            </div>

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

                                </select>

                            </div>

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

                            <div className="col-md-2 d-flex align-items-end">

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Search
                                </button>

                            </div>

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

            {/* ================= STORES TABLE ================= */}

            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h5 className="fw-bold mb-0">
                            All Stores
                        </h5>

                        <span className="text-muted">
                            {stores.length} stores
                        </span>

                    </div>

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            ></div>

                            <p className="text-muted mt-2">
                                Loading stores...
                            </p>

                        </div>

                    ) : stores.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-shop fs-1 text-muted"></i>

                            <p className="text-muted mt-2">
                                No stores found.
                            </p>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Store Name</th>
                                        <th>Email</th>
                                        <th>Address</th>
                                        <th>Rating</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {stores.map((store) => (

                                        <tr key={store.id}>

                                            <td>
                                                {store.id}
                                            </td>

                                            <td className="fw-semibold">
                                                {store.name}
                                            </td>

                                            <td>
                                                {store.email}
                                            </td>

                                            <td>
                                                {store.address}
                                            </td>

                                            <td>

                                                <span className="badge bg-warning text-dark">

                                                    <i className="bi bi-star-fill me-1"></i>

                                                    {store.rating ?? 0}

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

export default AdminStores;