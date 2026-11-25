import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "../context/useAuth";

export default function GuestOnlyRoute() {
    const { user, loading } = useSession();

    if (loading) {
        return <div className="status">Betöltés...</div>;
    }

    return user ? <Navigate to="/profil" replace /> : <Outlet />;
}
