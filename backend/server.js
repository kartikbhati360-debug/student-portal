const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
require("dotenv").config()

const connectDB = require('./config/db')

dotenv.config()

connectDB()

const app = express()

//Middleware

app.use(cors())
app.use(express.json())

// Routes

app.use('/api/auth', require('./routes/authRoutes'))

app.use('/api/students', require('./routes/studentRoutes'))

app.get('/', (req, res) => {
    res.send("API Running")
})

// Server

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
    
})