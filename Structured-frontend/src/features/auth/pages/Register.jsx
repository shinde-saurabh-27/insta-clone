import React, { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'
import "../styles/form.scss"
import { Link, useNavigate } from 'react-router'

const Register = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')  
    const [email, setEmail] = useState('')      
    const [name, setName] = useState('')
    const navigate = useNavigate()

    const {handleRegister, user, loading} = useAuth()

    function handleSubmit(e) {
            e.preventDefault()

            handleRegister(name, username, email, password).then((res)=>{
                    console.log(res.message)
                    navigate("/")
            })

            setName('')
            setUsername('')
            setEmail('')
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
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                        <input 
                          onInput={(e)=>{setName(e.target.value)}} 
                          type="text" name="name" id="name" 
                          placeholder='Enter your name'
                          value={name}
                        />
                        <input 
                          onInput={(e)=>{setUsername(e.target.value)}} 
                          type="text" name="username" id="username" 
                          placeholder='Enter Username'
                          value={username}
                        />
                        <input 
                          onInput={(e)=>{setEmail(e.target.value)}} 
                          type="email" name="email" id="email" 
                          placeholder='Enter email address'
                          value={email}
                        />
                        <input 
                          onInput={(e)=>{setPassword(e.target.value)}} 
                          type="password" name="password" id="password" 
                          placeholder='Enter Password'
                          value={password}
                        />
                        <button className='button primary-button' type="submit">Register</button>
                </form>
                <p>Already have an account! <Link to={"/login"}>log in to account.</Link></p>
        </div>
    </main>
  )
}

export default Register
