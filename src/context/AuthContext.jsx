import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const savedUser = localStorage.getItem("ticketHubUser");

        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error("Invalid saved user:", error);
                localStorage.removeItem("ticketHubUser");
            }
        }

        setLoading(false);

    }, []);

    const login = (userData) => {

        setUser(userData);

        localStorage.setItem(
            "ticketHubUser",
            JSON.stringify(userData)
        );
    };

    const logout = () => {

        setUser(null);

        localStorage.removeItem("ticketHubUser");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: !!user,
                loading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}