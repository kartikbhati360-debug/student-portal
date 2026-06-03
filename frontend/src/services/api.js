import axios from "axios"

const API = axios.create({
    
    baseURL: "https://student-portal-api.onrender.com/api"
})

export default API