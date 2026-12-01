const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
require("dotenv").config()

const connectDB = require('./config/db')

dotenv.config()

connectDB()

const app = express()

const cors = require("cors");

app.use(
  cors({
    origin: "https://student-portal-taupe-xi.vercel.app",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

//Middleware

app.use(express.json())

// Routes

app.use('/api/auth', require('./routes/authRoutes'))

app.use('/api/students', require('./routes/studentRoutes'))

app.get('/', (req, res) => {
    res.send("API Running")
})

// Server

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
   console.log(`Server Running On Port ${PORT}`)
})