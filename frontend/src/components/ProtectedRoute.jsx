import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "../context/useAuth";

export default function SignedInOnlyRoute() {
    const { user, loading } = useSession();

    if (loading) {
        return <div className="status">Betöltés...</div>;
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}
