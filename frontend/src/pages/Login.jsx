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

   <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-blue-500 flex justify-center items-center">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">

         <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">

            Student Portal

         </h1>

         <p className="text-center text-gray-500 mb-8">

            Login to continue

         </p>

         <div className="flex flex-col gap-5">

            <input

               type="email"

               placeholder="Enter Email"

               onChange={(e)=>setEmail(e.target.value)}

               className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"

            />

            <input

               type="password"

               placeholder="Enter Password"

               onChange={(e)=>setPassword(e.target.value)}

               className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"

            />

            <button

               onClick={handleLogin}

               className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"

            >

               Login

            </button>

            <div className="text-center mt-4">
               <Link
                  to="/register"
                  className="text-blue-600"
               >
                  Create Student Account
               </Link>
            </div>

         </div>

      </div>

   </div>

)
}

export default Login
