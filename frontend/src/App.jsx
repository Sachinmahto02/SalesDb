import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute    from "./components/ProtectedRoute";
import Login             from "./pages/Login";
import DashboardLayout   from "./pages/DashboardLayout";
import Overview          from "./pages/Overview";
import Products          from "./pages/Products";
import Profile           from "./pages/Profile";
import Activity          from "./pages/Activity";
import Users             from "./pages/Users";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{
          style: { background:"#1b1f2b", color:"#e8eaf0", border:"1px solid #252a38", fontSize:"14px" }
        }}/>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index            element={<Overview />} />
            <Route path="products"  element={<Products />} />
            <Route path="users"     element={<Users />} />
            <Route path="profile"   element={<Profile />} />
            <Route path="activity"  element={<Activity />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
