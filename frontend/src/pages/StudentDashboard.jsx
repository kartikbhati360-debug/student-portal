import { useEffect, useState } from "react"
import API from "../services/api"
import jsPDF from "jspdf"
import StudentNavbar from "../components/StudentNavbar"

function StudentDashboard() {

   const [student, setStudent] = useState(null)

   const email = localStorage.getItem("email")

   const fetchStudent = async () => {

      try {

         const res = await API.get("/students")

         const foundStudent = res.data.find(

            (s) => s.email === email

         )

         setStudent(foundStudent)

      } catch(error){

         console.log(error)

      }

   }

   useEffect(() => {

      const loadStudent = async () => {

        await fetchStudent()
      }

      loadStudent()

   }, [])

if (!student) {

   return (

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex justify-center items-center">

         <h1 className="text-white text-3xl">

            Loading...

         </h1>

      </div>

   )

}

   const getGrade = () => {

      if(student.marks >= 90) return "A+"

      if(student.marks >= 75) return "A"

      if(student.marks >= 60) return "B"

      if(student.marks >= 40) return "C"

      return "Fail"

   }

   const downloadPDF = () => {

   const doc = new jsPDF()

   doc.setFontSize(20)

   doc.text("Student Report Card", 20, 20)

   doc.text(`Name: ${student.name}`, 20, 40)

   doc.text(`Email: ${student.email}`, 20, 50)

   doc.text(`Course: ${student.course}`, 20, 60)

   doc.text(`Attendance: ${student.attendance}%`, 20, 70)

   doc.text(`Marks: ${student.marks}`, 20, 80)

   doc.text(`Grade: ${getGrade()}`, 20, 90)

   doc.save(`${student.name}-report-card.pdf`)

}

return (

   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">

      <StudentNavbar />

      <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-10">

         {/* HEADER */}

         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 md:p-8 shadow-2xl mb-8">

            <h1 className="text-2xl md:text-5xl font-bold text-white">

               🎓 Student Report Card

            </h1>

            <p className="text-gray-300 mt-3 text-sm md:text-base">

               Academic Performance Summary

            </p>

         </div>

         {/* REPORT CARD */}

         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 md:p-8 shadow-2xl">

            <div className="grid md:grid-cols-2 gap-6">

               <div>

                  <p className="text-gray-300">

                     Student Name

                  </p>

                  <h2 className="text-2xl font-bold text-white">

                     {student.name}

                  </h2>

               </div>

               <div>

                  <p className="text-gray-300">

                     Email

                  </p>

                  <h2 className="text-lg md:text-xl text-white break-all">

                     {student.email}

                  </h2>

               </div>

               <div>

                  <p className="text-gray-300">

                     Course

                  </p>

                  <h2 className="text-xl text-white">

                     {student.course}

                  </h2>

               </div>

               <div>

                  <p className="text-gray-300">

                     Attendance

                  </p>

                  <h2 className="text-xl text-white">

                     {student.attendance}%

                  </h2>

               </div>

               <div>

                  <p className="text-gray-300">

                     Marks

                  </p>

                  <h2 className="text-xl text-white">

                     {student.marks}

                  </h2>

               </div>

            </div>

            {/* GRADE */}

            <div className="mt-10 text-center">

               <div className="bg-green-500 text-white inline-block px-6 md:px-10 py-4 md:py-5 rounded-2xl shadow-xl">

                  <h2 className="text-lg">

                     Final Grade

                  </h2>

                  <p className="text-3xl md:text-5xl font-bold mt-2">

                     {getGrade()}

                  </p>

               </div>

            </div>

            {/* PDF BUTTON */}

            <div className="mt-10 text-center">

               <button

                  onClick={downloadPDF}

                  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl shadow-lg transition"

               >

                  Download Report Card

               </button>

            </div>

         </div>

      </div>

   </div>

)

}

export default StudentDashboard