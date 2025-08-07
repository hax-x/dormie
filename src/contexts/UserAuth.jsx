'use client';

import { createContext, useState, useEffect, useContext } from "react";
import PropTypes from 'prop-types';

const UserContext = createContext();

export default function UserProvider({ children }) {
    const [user, setUser] = useState({
        id: null,
        fullName: '',
        email: '',
        isAuthenticated: false, // Default to logged out
    });

    // Load user data from localStorage on initial load
    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("user");
            if (storedUser) {
                const parsedUser = JSON.parse(storedUser);
                if (parsedUser.isAuthenticated) {
                    setUser(parsedUser);
                }
            }
        } catch (error) {
            console.error("Error loading user from localStorage:", error);
            localStorage.removeItem("user");
        }
    }, []);

    // Save user data to localStorage whenever it changes
    useEffect(() => {
        if (user.isAuthenticated) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);

    const login = (userData) => {
        setUser({
            ...userData,
            isAuthenticated: true,
        });
    };

    const logout = () => {
        setUser({
            id: null,
            fullName: '',
            email: '',
            isAuthenticated: false,
        });
    };
    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

UserProvider.propTypes = {
    children: PropTypes.node.isRequired
};

// Export UserContext so it can be imported in the hook file
export { UserContext };
export const useUser = () => useContext(UserContext);
