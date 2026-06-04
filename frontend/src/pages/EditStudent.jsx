import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import API from "../services/api"
import Navbar from "../components/Navbar"

function EditStudent() {

    const {id} = useParams()
    const navigate = useNavigate()
    const [student, setStudent] = useState({
      name:"",
      email:"",
      course:"",
      attendance:0,
      marks:0
    })

    // fetch single student

    const fetchStudent = async () => {

        try {

            const res = await API.get("/students")

            const foundStudent = res.data.find(
                (s) => s._id === id
            )

            setStudent(foundStudent)
        }catch(error){
            console.log(error);
            
        }
    }

    useEffect(() => {

   const loadStudent = async () => {

      await fetchStudent()

   }

   loadStudent()

}, [])

    // handle change

    const handleChange = (e) => {

        setStudent({
            ...student,
            [e.target.name]:e.target.value
        })
    }

    // update student

    const handleUpdate = async () => {

        console.log(student);
        

   if (
      !student.name ||
      !student.email ||
      !student.course
   ) {

      alert("Please fill all fields")

      return

   }

   if (
      student.marks < 0 ||
      student.marks > 100
   ) {

      alert("Marks must be between 0 and 100")

      return

   }

   if (
      student.attendance < 0 ||
      student.attendance > 100
   ) {

      alert("Attendance must be between 0 and 100")

      return

   }

   try {

      await API.put(

         `/students/${id}`,

         student

      )

      alert("Student Updated")

      navigate("/dashboard")

   } catch(error){

      console.log(error)

   }

}
if (!student) {

   return (

      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">

         <h1 className="text-white text-2xl">

            Loading...

         </h1>

      </div>

   )

}

    return (

   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">

      <Navbar />

      <div className="flex justify-center items-center py-10 px-4">

         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 md:p-8 w-full max-w-lg shadow-2xl">

            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-white">

               Edit Student

            </h1>

            <div className="flex flex-col gap-4">

               <input
                  type="text"
                  name="name"
                  value={student.name}
                  onChange={handleChange}
                  className="bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="email"
                  name="email"
                  value={student.email}
                  onChange={handleChange}
                  className="bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="text"
                  name="course"
                  value={student.course}
                  onChange={handleChange}
                  className="bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="number"
                  name="attendance"
                  value={student.attendance}
                  onChange={handleChange}
                  className="bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <input
                  type="number"
                  name="marks"
                  value={student.marks}
                  onChange={handleChange}
                  className="bg-white/20 border border-white/20 text-white placeholder-gray-300 p-3 md:p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
               />

               <button
                  onClick={handleUpdate}
                  className="bg-green-500 hover:bg-green-600 text-white py-3 md:py-4 rounded-xl font-semibold transition text-sm md:text-base"
               >

                  Update Student

               </button>

            </div>

         </div>

      </div>

   </div>

)
    
}

export default EditStudent