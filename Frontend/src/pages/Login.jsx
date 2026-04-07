import { useContext, useEffect } from 'react'
import {AuthContext} from "../context/authContext"
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const {login} = useContext(AuthContext)
  const navigate = useNavigate()

  useEffect(()=>{
    async function loginUser() {
      await login("saurabh_s27", "test")
      navigate("/")
    }
    loginUser()
  },[])

  return (
    <div>
      
    </div>
  )
}

export default Login
