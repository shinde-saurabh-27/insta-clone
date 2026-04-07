import { createContext, useState } from "react";

export const AuthContext = createContext()

export function AuthProvider({children}) {

        const [user, setUser] = useState(null)
        const [loading, setLoading] = useState(false)

        return (
                <AuthContext.Provider value={{user, setUser, setLoading, loading}}>
                        {children}
                </AuthContext.Provider>
        )
}