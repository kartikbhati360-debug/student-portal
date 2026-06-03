const User = require("../models/User")

const Student = require("../models/Student")

const bcrypt = require("bcryptjs")

const jwt = require("jsonwebtoken")



// REGISTER

exports.register = async (req, res) => {


      console.log(req.body);

   try {

      const {name, email, password, role} = req.body

         const studentExists = await Student.findOne({

            email

         })

         if(!studentExists){

            return res.status(400).json({

               message:"Student record not found. Contact Faculty."

            })

         }      

      // check user exists

      const userExists = await User.findOne({email})

      if(userExists){

         return res.status(400).json({
            message:"User already exists"
         })

      }

      // HASH PASSWORD

      const hashedPassword = await bcrypt.hash(
         password,
         10
      )

      // CREATE USER

      const user = await User.create({

         name,
         email,
         password:hashedPassword,
         role

      })

      res.status(201).json({
         message: "User Registeres",
         user
      })

   } catch(error){

   console.log(error)

   res.status(500).json({
      message:error.message
   })

}

}

exports.login = async (req, res) => {

   try {

      const {email, password} = req.body

      // find user

      const user = await User.findOne({email})

      if(!user){

         return res.status(400).json({
            message:"User not found"
         })

      }

      // CHECK PASSWORD

      const isMatch = await bcrypt.compare(
         password,
         user.password
      )

      if(!isMatch){

         return res.status(400).json({
            message:"Invalid Password"
         })

      }

      // CREATE JWT TOKEN

      const token = jwt.sign(

         {
            id:user._id,
            role:user.role
         },

         process.env.JWT_SECRET,

         {
            expiresIn:"7d"
         }

      )

      res.json({

         message: "Login Success",

         token,

         user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
         }

      })

   } catch(error){

      console.log(error);
   
      res.status(500).json({
         message:error.message
      })

   }

}