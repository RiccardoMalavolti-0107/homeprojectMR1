import { useEffect, useState } from "react";
import { rememberSessionToken } from "../api/api";
import {
    requestAccountProfile,
    authenticateAccount,
    endAccountSession,
    renewSession,
    submitAccountRegistration
} from "../api/authService";
import { SessionContext } from "./authContext";

export function SessionProvider({ children }) {
    const [user, setUser] = useState(null);
    const [accessToken, updateAccessToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const rememberAccessToken = (sessionToken) => {
        updateAccessToken(sessionToken);
        rememberSessionToken(sessionToken);
    };

    useEffect(() => {
        const discardSession = () => {
            setUser(null);
            rememberAccessToken(null);
        };

        window.addEventListener("auth:unauthorized", discardSession);

        const restoreSession = async () => {
            try {
                const sessionData = await renewSession();
                rememberAccessToken(sessionData.accessToken);
                const accountProfile = await requestAccountProfile();
                setUser(accountProfile);
            } catch {
                discardSession();
            } finally {
                setIsLoading(false);
            }
        };

        restoreSession();

        return () => window.removeEventListener("auth:unauthorized", discardSession);
    }, []);

    const signIn = async (email, password) => {
        const sessionData = await authenticateAccount(email, password);
        rememberAccessToken(sessionData.accessToken);
        setUser(sessionData.user);
    };

    const createAccount = async (name, email, password) => {
        await submitAccountRegistration(name, email, password);
    };

    const signOut = async () => {
        try {
            await endAccountSession();
        } finally {
            setUser(null);
            rememberAccessToken(null);
        }
    };

    const contextValue = {
        user,
        accessToken,
        loading: isLoading,
        login: signIn,
        register: createAccount,
        logout: signOut
    };

    return <SessionContext.Provider value={contextValue}>{children}</SessionContext.Provider>;
}
