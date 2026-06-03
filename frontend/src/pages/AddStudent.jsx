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

   <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="flex justify-center items-center py-10">

         <div className="bg-white shadow-lg rounded-xl p-8 w-[500px]">

            <h1 className="text-3xl font-bold mb-6 text-center">

               Add Student

            </h1>

            <div className="flex flex-col gap-4">

               <input
                  type="text"
                  name="name"
                  value={student.name}
                  placeholder="Enter Name"
                  onChange={handleChange}
                  className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
               />

               <input
                  type="email"
                  name="email"
                  value={student.email}
                  placeholder="Enter Email"
                  onChange={handleChange}
                  className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
               />

               <input
                  type="text"
                  name="course"
                  value={student.course}
                  placeholder="Enter Course"
                  onChange={handleChange}
                  className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
               />

               <input
                  type="number"
                  name="attendance"
                  value={student.attendance}
                  placeholder="Attendance"
                  onChange={handleChange}
                  className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
               />

               <input
                  type="number"
                  name="marks"
                  value={student.marks}
                  placeholder="Marks"
                  onChange={handleChange}
                  className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
               />

               <button
                  onClick={handleSubmit}
                  className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition"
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