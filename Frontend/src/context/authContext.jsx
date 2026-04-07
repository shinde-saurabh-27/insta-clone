import { createContext, useState } from "react";
import Cookies from "js-cookie"

import { loginRequest, logoutRequest, registerRequest, getMeRequest } from "../services/authServices";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = async (username, password) => {
        const res = await loginRequest(username, password)
        setUser(res.data.user)
        return res.data.user
    }

    const logout = async () => {
        await logoutRequest()
        setUser(null)
    }

    const checkAuth = async () => {
        try {
            const res = await getMeRequest();
            setUser(res.data.user)
        } catch (err) {
            setUser(null)
        }
    }

    const register = async (name, username, email, password, profileImage) => {
        const res = await registerRequest(name, username, email, password, profileImage);
        setUser(res.data.user)
        return res.data.user
    }

    return (
        <AuthContext.Provider value={{user, login, logout, register, checkAuth}}>
            {children}
        </AuthContext.Provider>
    )
}