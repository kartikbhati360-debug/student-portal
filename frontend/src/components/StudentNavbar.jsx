import { useNavigate } from "react-router-dom"

function StudentNavbar() {

   const navigate = useNavigate()

   const handleLogout = () => {

      localStorage.clear()

      navigate("/")

   }

   return (

      <nav className="bg-indigo-600 text-white shadow-lg">

         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

            <h1 className="text-2xl font-bold">

               🎓 Student Portal

            </h1>

            <button

               onClick={handleLogout}

               className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"

            >

               Logout

            </button>

         </div>

      </nav>

   )

}

export default StudentNavbar