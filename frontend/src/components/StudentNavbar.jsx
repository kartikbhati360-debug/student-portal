import { useNavigate } from "react-router-dom"

function StudentNavbar() {

   const navigate = useNavigate()

   const handleLogout = () => {

      localStorage.clear()

      navigate("/")

   }

   return (

      <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">

         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

            {/* LOGO */}

            <div className="flex items-center gap-3">

               <div className="w-12 h-12 rounded-xl bg-indigo-500 flex items-center justify-center text-xl">

                  🎓

               </div>

               <div>

                  <h1 className="text-xl font-bold text-white">

                     Student Portal

                  </h1>

                  <p className="text-gray-300 text-xs">

                     Academic Dashboard

                  </p>

               </div>

            </div>

            {/* RIGHT SIDE */}

            <button

               onClick={handleLogout}

               className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow-lg transition"

            >

               Logout

            </button>

         </div>

      </nav>

   )

}

export default StudentNavbar