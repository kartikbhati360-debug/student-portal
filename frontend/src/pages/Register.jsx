import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import API from "../services/api"

function Register() {

   const navigate = useNavigate()

   const [formData, setFormData] = useState({

      name:"",
      email:"",
      password:"",
      confirmPassword:""

   })

   const handleChange = (e) => {

      setFormData({

         ...formData,

         [e.target.name]: e.target.value

      })

   }

   const handleRegister = async () => {

      if(
         !formData.name ||
         !formData.email ||
         !formData.password ||
         !formData.confirmPassword
      ){

         alert("Please fill all fields")

         return

      }

      if(formData.password !== formData.confirmPassword){

         alert("Passwords do not match")

         return

      }

      try{

         await API.post("/auth/register",{

            name: formData.name,
            email: formData.email,
            password: formData.password,

            role:"student"

         })

         alert("Registration Successful")

         navigate("/")

      }catch(error){

         console.log(error);
         

         alert(
            error.response?.data?.message ||
            "Registration Faild"
         )

      }

   }

   return (

      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-blue-500 flex justify-center items-center">

         <div className="bg-white p-10 rounded-2xl shadow-2xl w-[450px]">

            <h1 className="text-4xl font-bold text-center mb-6">

               Student Register

            </h1>

            <div className="flex flex-col gap-4">

               <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
               />

               <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
               />

               <input
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
               />

               <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
               />

               <button
                  onClick={handleRegister}
                  className="bg-indigo-600 text-white py-3 rounded-lg"
               >

                  Register

               </button>

               <Link
                  to="/"
                  className="text-center text-blue-600"
               >

                  Already have an account?

               </Link>

            </div>

         </div>

      </div>

   )

}

export default Register