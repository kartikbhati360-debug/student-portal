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

   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex justify-center items-center px-4">

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10 w-full max-w-md shadow-2xl">

         <div className="text-center mb-8">

            <div className="w-20 h-20 bg-indigo-500 rounded-2xl flex items-center justify-center mx-auto text-4xl">

               🎓

            </div>

            <h1 className="text-4xl font-bold text-white mt-5">

               Create Account

            </h1>

            <p className="text-gray-300 mt-2">

               Register as a Student

            </p>

         </div>

         <div className="space-y-4">

            <input

               type="text"

               name="name"

               placeholder="Enter Name"

               onChange={handleChange}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <input

               type="email"

               name="email"

               placeholder="Enter Email"

               onChange={handleChange}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <input

               type="password"

               name="password"

               placeholder="Enter Password"

               onChange={handleChange}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <input

               type="password"

               name="confirmPassword"

               placeholder="Confirm Password"

               onChange={handleChange}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <button

               onClick={handleRegister}

               className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition"

            >

               Register

            </button>

         </div>

         <div className="text-center mt-6">

            <Link

               to="/"

               className="text-indigo-300 hover:text-white transition"

            >

               Already have an account?

            </Link>

         </div>

      </div>

   </div>

)

}

export default Register