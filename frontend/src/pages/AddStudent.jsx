import { useState } from "react"
import { useNavigate } from "react-router-dom"

import API from "../services/api"
import Navbar from "../components/Navbar"

function AddStudent() {

    const navigate = useNavigate()

   const [student, setStudent] = useState({

      name:"",
      email:"",
      course:"",
      attendance:"",
      marks:""

   })

   const handleChange = (e) => {

      setStudent({

         ...student,

         [e.target.name]: e.target.value

      })

   }

   const handleSubmit = async () => {

      try {

         const res = await API.post(

            "/students",

            student

         )

         console.log(res.data)

         alert("Student Added")

         setStudent({
            name:"",
            email:"",
            course:"",
            attendance:0,
            marks:0
         })

         navigate("/dashboard")

      } catch(error){

         console.log(error)

      }

   }

   return (

   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">

      <Navbar />

            <div className="max-w-7xl mx-auto px-6 pt-8">

         <h1 className="text-white text-2xl md:text-4xl font-bold">

            Student Management

         </h1>

         <p className="text-gray-300 mt-2 text-sm md:text-base">

            Add and manage student records efficiently

         </p>

            </div>

      <div className="flex justify-center items-center py-12 px-4">

         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 md:p-8 w-full max-w-lg shadow-2xl">

            <h1 className="text-2xl md:text-4xl font-bold text-white text-center mb-2">

               Add Student

            </h1>

            <p className="text-center text-gray-300 mb-8">

               Create a new student record

            </p>

            <div className="flex flex-col gap-4">

               <input
                  type="text"
                  name="name"
                  value={student.name}
                  placeholder="Enter Name"
                  onChange={handleChange}
                  className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="email"
                  name="email"
                  value={student.email}
                  placeholder="Enter Email"
                  onChange={handleChange}
                  className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="text"
                  name="course"
                  value={student.course}
                  placeholder="Enter Course"
                  onChange={handleChange}
                  className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="number"
                  name="attendance"
                  value={student.attendance}
                  placeholder="Attendance"
                  onChange={handleChange}
                  className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="number"
                  name="marks"
                  value={student.marks}
                  placeholder="Marks"
                  onChange={handleChange}
                  className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <button

                  onClick={handleSubmit}

                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg shadow-lg transition mt-6"

               >

                  Add Student

               </button>

            </div>

         </div>

      </div>

   </div>

)

}

export default AddStudent