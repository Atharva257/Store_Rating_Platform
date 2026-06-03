import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import Stores from "./pages/admin/Stores";

// User Pages
import UserStores from "./pages/user/Stores";

// Owner Pages
import OwnerDashboard from "./pages/owner/Dashboard";

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Admin Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN"]}
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN"]}
            >
              <Users />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/stores"
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN"]}
            >
              <Stores />
            </ProtectedRoute>
          }
        />

        {/* User Routes */}

        <Route
          path="/stores"
          element={
            <ProtectedRoute
              allowedRoles={["USER"]}
            >
              <UserStores />
            </ProtectedRoute>
          }
        />

        {/* Owner Routes */}

        <Route
          path="/owner"
          element={
            <ProtectedRoute
              allowedRoles={["OWNER"]}
            >
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Root Redirect */}

        <Route
          path="/"
          element={
            user ? (
              user.role === "ADMIN" ? (
                <Navigate to="/admin" />
              ) : user.role === "OWNER" ? (
                <Navigate to="/owner" />
              ) : (
                <Navigate to="/stores" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Unknown Routes */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;