import { NavLink, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/useAuth";

export default function AppFrame() {
    const { user, logout, loading } = useSession();
    const navigateTo = useNavigate();

    const exitAccount = async () => {
        await logout();
        navigateTo("/login");
    };

    return (
        <div className="app-shell">
            <header className="navbar">
                <NavLink className="brand" to="/">
                    HOMEPROJEKT
                </NavLink>
                {!loading && (
                    <nav>
                        <NavLink to="/">Főoldal</NavLink>
                        {user ? (
                            <>
                                <NavLink to="/profil">Profil</NavLink>
                                <button className="nav-button" type="button" onClick={exitAccount}>
                                    Kijelentkezés
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/reg">Regisztráció</NavLink>
                                <NavLink to="/login">Bejelentkezés</NavLink>
                            </>
                        )}
                    </nav>
                )}
            </header>
            <main className="main-content">
                <Outlet />
            </main>
            <footer>
                <span>© {new Date().getFullYear()} HOMEPROJEKT</span>
            </footer>
        </div>
    );
}
