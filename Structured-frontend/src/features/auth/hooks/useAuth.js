import { useContext } from "react";
import {AuthContext} from "../auth.context.jsx"
import { login, register } from "../services/auth.api.js";

export default function useAuth(){
        const context = useContext(AuthContext)

        const {user, setUser, loading, setLoading} = context

        const handleLogin = async (username, password) => {
                        setLoading(true)
        
                        try{
                                const res = await login(username, password)
                                setUser(res.user)
                                return res
                        } catch (err) {
                                console.log(err)
                        } finally{
                                setLoading(false)
                        }
                }

        const handleRegister = async (name, username, email, password) => {
                setLoading(true)

                try{
                        const res = await register(name, username, email, password)
                        setUser(res.user)
                } catch(err) {
                        console.log(err)
                } finally {
                        setLoading(false)
                }
        }

        return {user, loading, handleLogin, handleRegister}
}