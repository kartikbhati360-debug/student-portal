import { useState } from "react"
import API from "../services/api"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"



function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()



    const handleLogin = async () => {

        try {
            const res = await API.post("/auth/login", {
                email,
                password
            })

            console.log(res.data);

            alert("Login Success")

            // Save token

            localStorage.setItem(
                "token",
                res.data.token
            )

            localStorage.setItem(
               "role",
               res.data.user.role
            )

            localStorage.setItem(
               "email",
               res.data.user.email
            )


            if(res.data.user.role === "faculty"){

               navigate("/dashboard")
            }else {
               navigate("/student-dashboard")
            }
            
        } catch(error){
            console.log(error.res);

            alert("Login Failed")
            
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

               Welcome Back

            </h1>

            <p className="text-gray-300 mt-2">

               Login to Student Management Portal

            </p>

         </div>

         <div className="space-y-4">

            <input

               type="email"

               placeholder="Enter Email"

               value={email}

               onChange={(e)=>setEmail(e.target.value)}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <input

               type="password"

               placeholder="Enter Password"

               value={password}

               onChange={(e)=>setPassword(e.target.value)}

               className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"

            />

            <button

               onClick={handleLogin}

               className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition"

            >

               Login

            </button>

         </div>

         <div className="text-center mt-6">

            <Link

               to="/register"

               className="text-indigo-300 hover:text-white transition"

            >

               Create Student Account

            </Link>

         </div>

      </div>

   </div>

)
}

export default Login
