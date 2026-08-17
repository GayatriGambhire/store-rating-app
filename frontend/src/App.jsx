import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminStores from "./pages/admin/AdminStores.jsx";

import UserStores from "./pages/user/UserStores.jsx";

import OwnerDashboard from "./pages/owner/OwnerDashboard.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";
function App() {
    return (
        <Routes>

            <Route
                path="/"
                element={
                    <Navigate
                        to="/login"
                        replace
                    />
                }
            />

            {/* Authentication */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/signup"
                element={<Signup />}
            />

            {/* Admin */}

            <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
            />

            <Route
                path="/admin/users"
                element={<AdminUsers />}
            />

            <Route
                path="/admin/stores"
                element={<AdminStores />}
            />

            {/* User */}

            <Route
                path="/user/stores"
                element={<UserStores />}
            />

            {/* Owner */}

            <Route
                path="/owner/dashboard"
                element={<OwnerDashboard />}
            />
            <Route
    path="/change-password"
    element={<ChangePassword />}
/>

        </Routes>
    );
}

export default App;