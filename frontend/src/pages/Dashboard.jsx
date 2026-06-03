import { useEffect, useState } from "react"
import API from "../services/api"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"

function Dashboard() {

    const [students, setStudents] = useState([])
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(true)

    //fetch student

 const fetchStudents = async () => {

   try {

      setLoading(true)

      const res = await API.get("/students")

      setStudents(res.data)

   } catch(error){

      console.log(error)

   } finally {

      setLoading(false)

   }

}

const deleteStudent = async (id) => {

   const confirmDelete = window.confirm(

      "Are you sure you want to delete this student?"

   )

   if (!confirmDelete) {

      return

   }

   try {

      await API.delete(`/students/${id}`)

      alert("Student Deleted")

      fetchStudents()

   } catch(error){

      console.log(error)

   }

}

    useEffect(() => {

   const loadStudents = async () => {

      await fetchStudents()

   }

   loadStudents()

}, [])

        const totalStudents = students.length

        const averageMarks = students.length > 0

        ? Math.floor(

        students.reduce(

            (acc, curr) => acc + Number(curr.marks),

            0

        ) / students.length

        )

        : 0

        const topMarks = students.length > 0

        ? Math.max(

        ...students.map(

            (s) => Number(s.marks)

        )

        )

        : 0

            const filteredStudents = students.filter((student) => {

                return student.name
                    .toLowerCase()
                    .includes(search.toLowerCase())

                })

                if (loading) {

                    return (

                        <div className="min-h-screen flex justify-center items-center">

                            <h1 className="text-3xl font-bold text-indigo-600">

                                Loading Dashboard...

                            </h1>

                        </div>

                    )

                    }

    return (
                <div className="p-5 bg-gray-100 min-h-screen">
                    <Navbar totalStudents={totalStudents} />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5">

                            <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg">

                                <h2 className="text-xl font-semibold">

                                    Total Students

                                </h2>

                                <p className="text-4xl font-bold mt-3">

                                    {totalStudents}

                                </p>

                            </div>

                            <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">

                                <h2 className="text-xl font-semibold">

                                    Average Marks

                                </h2>

                                <p className="text-4xl font-bold mt-3">

                                    {averageMarks}

                                </p>

                            </div>

                            <div className="bg-purple-500 text-white p-6 rounded-xl shadow-lg">

                                <h2 className="text-xl font-semibold">

                                    Top Marks

                                </h2>

                                <p className="text-4xl font-bold mt-3">

                                    {topMarks}

                                </p>

                            </div>

                        </div>

                    <div className="p-5">

                        <input

                            type="text"

                            placeholder="Search Student"

                            value={search}

                            onChange={(e)=>setSearch(e.target.value)}

                            className="border bg-white shadow-sm p-4 rounded-xl w-full mb-5 outline-none focus:ring-2 focus:ring-indigo-400"
                        />

                    </div>

                    <div className="px-5">

                    <h1 className="text-4xl font-bold text-gray-800">

                        Dashboard

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Manage all student records here

                    </p>

                    </div>

                    {
                        filteredStudents.length === 0 ? (

                            <div className="text-center mt-10">

                                <h2 className="text-2xl font-bold text-gray-600">

                                    No Students Found

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    Add your first student to get started.

                                </p>

                            </div>

                        ) : (
                        filteredStudents.map((student)=> {

                            return (
                                <div

                                key={student._id}

                                className="bg-white shadow-md hover:shadow-2xl transition duration-300 p-6 rounded-2xl mb-5 border"

                                >

                                <div className="flex items-center gap-4 mb-4">

                                    <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xl">

                                        {student.name.charAt(0).toUpperCase()}

                                    </div>

                                    <div>

                                        <h2 className="text-2xl font-bold">

                                            {student.name}

                                        </h2>

                                        <p className="text-gray-500">

                                            {student.email}

                                        </p>

                                    </div>

                                    </div>

                                <p className="font-medium text-indigo-600">
                                      📚 {student.course}
                                    </p>

                                <div className="mt-2">
                                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

                                    Attendance: {student.attendance}

                                    </span>

                                </div>

                                <div className="mt-3">

                                    <span className="bg-green-100 text-blue-700 px-3 py-1 rounded-full">

                                    Marks: {student.marks}

                                    </span>

                                </div>

                                <div className="flex gap-3 mt-3">

                                    <Link to={`/edit-student/${student._id}`}>

                                        <button className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded-lg">

                                            Edit

                                        </button>

                                    </Link>

                                    <button

                                        onClick={() => deleteStudent(student._id)}

                                        className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg"

                                    >

                                        Delete

                                    </button>

                                    <Link to={`/report/${student._id}`}>

                                        <button className="bg-green-500 hover:bg-green-600 transition text-white px-4 py-2 rounded-lg">
                                            Report
                                        </button>
                                    </Link>

                                    </div>

                                </div>
                            )
                        })
                    )}
                </div>


    )

}

export default Dashboard