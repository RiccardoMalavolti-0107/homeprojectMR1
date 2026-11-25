import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/useAuth";

export default function RegistrationPage() {
    const { register } = useSession();
    const navigateTo = useNavigate();
    const [formValues, setFormValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
    const [formError, setFormError] = useState("");

    const updateFormValue = (changeEvent) => {
        setFormValues({ ...formValues, [changeEvent.target.name]: changeEvent.target.value });
    };

    const submitRegistration = async (submitEvent) => {
        submitEvent.preventDefault();
        setFormError("");

        if (!formValues.name.trim() || !formValues.email.trim() || !formValues.password) {
            setFormError("Minden mező kitöltése kötelező.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
            setFormError("Adj meg érvényes email címet.");
            return;
        }
        if (formValues.password.length < 8) {
            setFormError("A jelszónak legalább 8 karakter hosszúnak kell lennie.");
            return;
        }
        if (formValues.password !== formValues.confirmPassword) {
            setFormError("A két jelszó nem egyezik.");
            return;
        }

        try {
            await register(formValues.name.trim(), formValues.email.trim(), formValues.password);
            navigateTo("/login");
        } catch (requestError) {
            setFormError(requestError.response?.data?.message || "A regisztráció nem sikerült.");
        }
    };

    return (
        <section className="auth-card">
            <h1>Regisztráció</h1>
            {formError && (
                <div className="error" role="alert">
                    {formError}
                </div>
            )}
            <form onSubmit={submitRegistration}>
                <label htmlFor="name">Név</label>
                <input id="name" name="name" value={formValues.name} onChange={updateFormValue} />
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={formValues.email} onChange={updateFormValue} />
                <label htmlFor="password">Jelszó</label>
                <input id="password" name="password" type="password" value={formValues.password} onChange={updateFormValue} />
                <label htmlFor="confirmPassword">Jelszó újra</label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formValues.confirmPassword}
                    onChange={updateFormValue}
                />
                <button type="submit">Regisztráció</button>
            </form>
        </section>
    );
}
