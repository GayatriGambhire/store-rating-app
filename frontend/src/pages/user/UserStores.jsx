import { useEffect, useState } from "react";
import axios from "axios";

function UserStores() {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    const fetchStores = async (searchValue = "") => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/api/user/stores",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    params: {
                        search: searchValue,
                        sortBy: "name",
                        order: "asc",
                    },
                }
            );

            setStores(response.data.stores);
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
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchStores(search);
    };

    const handleRating = async (storeId, rating) => {
        try {
            setError("");
            setMessage("");

            await axios.post(
                "http://localhost:5000/api/user/ratings",
                {
                    storeId,
                    rating,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage("Rating submitted successfully.");

            fetchStores(search);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to submit rating."
            );
        }
    };

    const handleUpdateRating = async (
        ratingId,
        rating
    ) => {
        try {
            setError("");
            setMessage("");

            await axios.put(
                `http://localhost:5000/api/user/ratings/${ratingId}`,
                {
                    rating,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage("Rating updated successfully.");

            fetchStores(search);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    "Failed to update rating."
            );
        }
    };

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <div className="container-fluid p-4">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold mb-1">
                        Stores
                    </h2>

                    <p className="text-muted mb-0">
                        Find stores and rate your experience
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

            {/* Messages */}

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

            {/* Search */}

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">

                    <form
                        onSubmit={handleSearch}
                        className="d-flex gap-2"
                    >

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by store name or address..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            <i className="bi bi-search me-2"></i>
                            Search
                        </button>

                    </form>

                </div>
            </div>

            {/* Stores */}

            {loading ? (
                <div className="text-center py-5">
                    <div
                        className="spinner-border text-primary"
                        role="status"
                    ></div>

                    <p className="mt-2 text-muted">
                        Loading stores...
                    </p>
                </div>
            ) : stores.length === 0 ? (
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <i className="bi bi-shop fs-1 text-muted"></i>

                        <h5 className="mt-3">
                            No stores found
                        </h5>

                        <p className="text-muted">
                            Try another search.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="row g-4">

                    {stores.map((store) => (
                        <div
                            className="col-md-6 col-lg-4"
                            key={store.id}
                        >

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body p-4">

                                    <div className="d-flex justify-content-between align-items-start">

                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                {store.name}
                                            </h5>

                                            <p className="text-muted small mb-2">
                                                <i className="bi bi-geo-alt me-1"></i>
                                                {store.address}
                                            </p>

                                            <p className="text-muted small">
                                                <i className="bi bi-envelope me-1"></i>
                                                {store.email}
                                            </p>
                                        </div>

                                        <span className="badge bg-warning text-dark">
                                            <i className="bi bi-star-fill me-1"></i>
                                            {store.overallRating ?? 0}
                                        </span>

                                    </div>

                                    <hr />

                                    <p className="small fw-semibold mb-2">
                                        Your Rating
                                    </p>

                                    <div className="d-flex gap-2">

                                        {[1, 2, 3, 4, 5].map(
                                            (rating) => (
                                                <button
                                                    key={rating}
                                                    type="button"
                                                    className={
                                                        store.userRating ===
                                                        rating
                                                            ? "btn btn-warning"
                                                            : "btn btn-outline-warning"
                                                    }
                                                    onClick={() => {
                                                        if (
                                                            store.ratingId
                                                        ) {
                                                            handleUpdateRating(
                                                                store.ratingId,
                                                                rating
                                                            );
                                                        } else {
                                                            handleRating(
                                                                store.id,
                                                                rating
                                                            );
                                                        }
                                                    }}
                                                >
                                                    {rating}
                                                </button>
                                            )
                                        )}

                                    </div>

                                    <p className="small text-muted mt-2 mb-0">
                                        {store.userRating
                                            ? `Your rating: ${store.userRating}/5`
                                            : "You have not rated this store yet."}
                                    </p>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default UserStores;