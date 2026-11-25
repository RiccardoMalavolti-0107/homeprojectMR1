import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/useAuth";

export default function LoginPage() {
    const { login } = useSession();
    const navigateTo = useNavigate();
    const [credentials, setCredentials] = useState({ email: "", password: "" });
    const [formError, setFormError] = useState("");

    const updateCredential = (changeEvent) => {
        setCredentials({ ...credentials, [changeEvent.target.name]: changeEvent.target.value });
    };

    const submitCredentials = async (submitEvent) => {
        submitEvent.preventDefault();
        setFormError("");
        if (!credentials.email.trim() || !credentials.password) {
            setFormError("Email és jelszó megadása kötelező.");
            return;
        }

        try {
            await login(credentials.email.trim(), credentials.password);
            navigateTo("/profil");
        } catch (requestError) {
            setFormError(requestError.response?.data?.message || "A bejelentkezés nem sikerült.");
        }
    };

    return (
        <section className="auth-card">
            <h1>Bejelentkezés</h1>

            {formError && (
                <div className="error" role="alert">
                    {formError}
                </div>
            )}

            <form onSubmit={submitCredentials}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={credentials.email} onChange={updateCredential} />
                <label htmlFor="password">Jelszó</label>
                <input id="password" name="password" type="password" value={credentials.password} onChange={updateCredential} />
                <button type="submit">Bejelentkezés</button>
            </form>
        </section>
    );
}
