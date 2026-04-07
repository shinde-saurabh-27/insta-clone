import React, { use, useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'
import "../styles/form.scss"
import { Link, useNavigate } from 'react-router'

const Login = () => {

        const [username, setUsername] = useState('')
        const [password, setPassword] = useState('')   
        const navigate = useNavigate()     

        const {handleLogin, user, loading} = useAuth()

        function handleSubmit(e) {
                e.preventDefault()

                handleLogin(username, password).then((res)=>{
                        console.log(res.message)
                        navigate("/")
                })

                setUsername('')
                setPassword('')

        }

        useEffect(()=>{console.log(user)},[user])

        if (loading) {
                return (
                        <main><h1>Loading.....</h1></main>
                )
        }

  return (
    <main>
        <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                        <input 
                                onInput={(e)=>{setUsername(e.target.value)}} 
                                type="text" name="username" id="username" 
                                placeholder='Enter Username'
                                value={username}
                        />
                        <input 
                                onInput={(e)=>{setPassword(e.target.value)}} 
                                type="password" name="password" id="password" 
                                placeholder='Enter Password'
                                value={password}
                        />
                        <button className='button primary-button' type="submit">Login</button>
                </form>
                <p>don't have an account! <Link to={"/register"}>Create One.</Link></p>
        </div>
    </main>
  )
}

export default Login
