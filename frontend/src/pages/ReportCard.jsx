import {

   useEffect,
   useState

} from "react"

import {

   useParams

} from "react-router-dom"

import API from "../services/api"

import Navbar from "../components/Navbar"

import jsPDF from "jspdf"

function ReportCard() {

   const { id } = useParams()

   const [student, setStudent] = useState(null)

   const fetchStudent = async () => {

      try {

         const res = await API.get("/students")

         const foundStudent = res.data.find(

            (s) => s._id === id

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

   // GRADE LOGIC

   const getGrade = () => {

      if(student.marks >= 90) return "A+"

      if(student.marks >= 75) return "A"

      if(student.marks >= 60) return "B"

      if(student.marks >= 40) return "C"

      return "Fail"

   }

   if(!student){

      return <h1>Loading...</h1>

   }

   const downloadPDF = () => {

   const doc = new jsPDF()

   doc.setFontSize(20)

   doc.text("Student Report Card", 20, 20)

   doc.setFontSize(12)

   doc.text(`Name: ${student.name}`, 20, 40)

   doc.text(`Email: ${student.email}`, 20, 50)

   doc.text(`Course: ${student.course}`, 20, 60)

   doc.text(`Attendance: ${student.attendance}%`, 20, 70)

   doc.text(`Marks: ${student.marks}`, 20, 80)

   doc.text(`Grade: ${getGrade()}`, 20, 90)

   doc.save(`${student.name}-report-card.pdf`)

}

   return (

   <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">

      <Navbar />

      <div className="flex justify-center items-center py-12 px-4">

         <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden">

            {/* HEADER */}

            <div className="bg-indigo-600 text-white p-6 text-center">

               <h1 className="text-4xl font-bold">

                  Student Report Card

               </h1>

               <p className="mt-2 text-indigo-100">

                  Academic Performance Summary

               </p>

            </div>

            {/* BODY */}

            <div className="p-8">

               <div className="space-y-5">

                  <div className="flex justify-between border-b pb-3">

                     <span className="font-semibold text-gray-700">

                        Student Name

                     </span>

                     <span className="text-gray-900">

                        {student.name}

                     </span>

                  </div>

                  <div className="flex justify-between border-b pb-3">

                     <span className="font-semibold text-gray-700">

                        Email

                     </span>

                     <span className="text-gray-900">

                        {student.email}

                     </span>

                  </div>

                  <div className="flex justify-between border-b pb-3">

                     <span className="font-semibold text-gray-700">

                        Course

                     </span>

                     <span className="text-gray-900">

                        {student.course}

                     </span>

                  </div>

                  <div className="flex justify-between border-b pb-3">

                     <span className="font-semibold text-gray-700">

                        Attendance

                     </span>

                     <span className="text-gray-900">

                        {student.attendance}%

                     </span>

                  </div>

                  <div className="flex justify-between border-b pb-3">

                     <span className="font-semibold text-gray-700">

                        Marks

                     </span>

                     <span className="text-gray-900">

                        {student.marks}

                     </span>

                  </div>

               </div>

               {/* GRADE BOX */}

               <div className="mt-8 text-center">

                  <div className="bg-green-100 text-green-700 inline-block px-8 py-4 rounded-xl shadow">

                     <h2 className="text-lg font-semibold">

                        Final Grade

                     </h2>

                     <p className="text-4xl font-bold mt-2">

                        {getGrade()}

                     </p>

                  </div>

               </div>

               <button
               onClick={downloadPDF}
               className="bg-indigo-600 hover:bg-indigo-800 text-white px-6 py-3 rounded-lg mt-6"
               >
                  Download PDF
               </button>

            </div>

         </div>

      </div>

   </div>

)

}

export default ReportCard