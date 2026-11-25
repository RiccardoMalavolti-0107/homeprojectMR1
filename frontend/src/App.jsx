import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { SessionProvider } from "./context/AuthProvider";
import AppFrame from "./components/Layout";
import SignedInOnlyRoute from "./components/ProtectedRoute";
import GuestOnlyRoute from "./components/PublicOnlyRoute";
import WelcomePage from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import "./App.css";

function HomeProjectApp() {
    return (
        <BrowserRouter>
            <SessionProvider>
                <Routes>
                    <Route element={<AppFrame />}>
                        <Route path="/" element={<WelcomePage />} />
                        <Route element={<GuestOnlyRoute />}>
                            <Route path="/reg" element={<Register />} />
                            <Route path="/login" element={<Login />} />
                        </Route>
                        <Route element={<SignedInOnlyRoute />}>
                            <Route path="/profil" element={<Profile />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </SessionProvider>
        </BrowserRouter>
    );
}

export default HomeProjectApp;
