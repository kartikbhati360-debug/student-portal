import { Link, useNavigate } from "react-router-dom"


const role = localStorage.getItem("role")

function Navbar({ totalStudents })  {



        const navigate = useNavigate()

            const handleLogout = () => {

            localStorage.removeItem("token")

            navigate("/")
        }


    return (

        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold text-blue-600">
            🎓 Student Management Portal
        </h1>

        <div className="flex items-center gap-4">

            <Link
            to="/dashboard"
            className="font-medium text-white hover:text-gray-600 bg-blue-500 px-4 py-2 rounded-lg "
            >
            Dashboard
            </Link>

            <Link
            to="/add-student"
            className="font-medium text-white hover:text-gray-600 px-4 py-2 rounded-lg bg-blue-500"
            >
            Add Student
            </Link>

            <div className="bg-blue-500 text-white px-4 py-2 rounded-lg">
            Students: {totalStudents}
            </div>

            <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
            Logout
            </button>

        </div>

        </nav>
    )
}

export default Navbar