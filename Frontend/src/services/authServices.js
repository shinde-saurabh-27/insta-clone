import axios from "axios"

export const loginRequest = (username, password) => {
    const requestBody = username.split("@").length > 1 ? {email: username, password:password} : {username:username, password:password}

    return axios.post(`http://localhost:3000/api/auth/login`, requestBody, {withCredentials: true})
}

export const logoutRequest = () => axios.post(`http://localhost:3000/api/auth/logout`, {withCredentials: true})

export const getMeRequest = () => axios.get(`http://localhost:3000/api/auth/get-me`, {withCredentials: true})

export const registerRequest = (name, username, email, password, profileImage) => axios.post(`http://localhost:3000/api/auth/regiter`, {name: name, username: username, email:email, password: password, profileImage:profileImage}, {withCredentials: true})