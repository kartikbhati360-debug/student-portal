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

                            <h1 className="text-3xl font-bold md:text-5xl text-indigo-600">

                                Loading Dashboard...

                            </h1>

                        </div>

                    )

                    }

    return (
                <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
                    <Navbar totalStudents={totalStudents} />

                    <div className="max-w-7xl mx-auto px-6 py-10">

                        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">

                            <h1 className="text-3xl md:text-5xl font-bold text-white">

                                🎓 Student Management Portal

                            </h1>

                            <p className="text-gray-300 mt-4 text-sm md:text-lg">

                                Manage Students, Attendance, Marks and Reports

                            </p>

                        </div>

                    </div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6 mb-10">

                    <div className="bg-blue-500 rounded-3xl p-6 shadow-xl">

                        <h2 className="text-white text-lg">

                            Total Students

                        </h2>

                        <p className="text-3xl md:text-5xl font-bold text-white mt-3">

                            {totalStudents}

                        </p>

                    </div>

                    <div className="bg-green-500 rounded-3xl p-6 shadow-xl">

                        <h2 className="text-white text-lg">

                            Average Marks

                        </h2>

                        <p className="text-5xl font-bold text-white mt-3">

                            {averageMarks}

                        </p>

                    </div>

                    <div className="bg-purple-500 rounded-3xl p-6 shadow-xl">

                        <h2 className="text-white text-lg">

                            Top Marks

                        </h2>

                        <p className="text-5xl font-bold text-white mt-3">

                            {topMarks}

                        </p>

                    </div>

                    </div>

                    <div className="max-w-7xl mx-auto px-6 mb-10">

                    <input

                        type="text"

                        placeholder="🔍 Search Student..."

                        value={search}

                        onChange={(e)=>setSearch(e.target.value)}

                        className="w-full p-4 md:p-5 rounded-2xl bg-white shadow-xl outline-none text-base md:text-lg"

                    />

                    </div>

                    <div className="max-w-7xl mx-auto px-6 mb-8">

                    <h1 className="text-2xl md:text-4xl font-bold text-white">

                        Faculty Dashboard

                    </h1>

                    <p className="text-gray-300 mt-2 text-sm text-lg">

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
                                
                                className="max-w-7xl mx-auto px-6">
                                <div

                                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-2xl mb-6 hover:scale-[1.02] transition"

                                >

                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-4">

                                    <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xl">

                                        {student.name.charAt(0).toUpperCase()}

                                    </div>

                                    <div>

                                        <div className="flex justify-between items-center mb-5">

                                        <h2 className="text-xl md:text-3xl font-bold text-white text-center sm:text-left">

                                            {student.name}

                                        </h2>

                                        </div>

                                        <p className="text-gray-300 text-center sm:text-left break-all">

                                            {student.email}

                                        </p>

                                    </div>

                                    </div>

                                <div className="space-y-3 text-gray-200 text-sam md:text-lg">

                                    <p>

                                        📧 {student.email}

                                    </p>

                                    <p>

                                        📊 Attendance: {student.attendance}%

                                    </p>

                                    <p>

                                        📝 Marks: {student.marks}

                                    </p>

                                    <p>
                                        📚 {student.course}
                                    </p>

                                </div>

                                <div className="flex flex-wrap gap-3 mt-6">

                                <Link to={`/edit-student/${student._id}`}>

                                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 md:px-5 py-2 rounded-xl shadow-lg text-sm md:text-base">

                                        Edit

                                    </button>

                                </Link>

                                <button

                                    onClick={() => deleteStudent(student._id)}

                                    className="bg-red-500 hover:bg-red-600 text-white px-4 md:px-5 py-2 rounded-xl shadow-lg text-sm md:text-base"

                                >

                                    Delete

                                </button>

                                <Link to={`/report/${student._id}`}>

                                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 md:px-5 py-2 rounded-xl shadow-lg text-sm md:text-base">

                                        Report

                                    </button>

                                </Link>

                                </div>

                                </div>
                                </div>
                            )
                        })
                    )}


                </div>


    )

}

export default Dashboard