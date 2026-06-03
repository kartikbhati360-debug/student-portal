import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import AddStudent from "./pages/AddStudent";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import EditStudent from "./pages/EditStudent"
import ProtectedRoute from "./components/ProtectedRoute";
import ReportCard from "./pages/ReportCard"
import StudentDashboard from "./pages/StudentDashboard";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import Register from "./pages/Register";

function App() {

  return (

    <BrowserRouter>

    <Routes>
      <Route path="/"
      element={<Login />}
      />

      <Route
          path="/dashboard"
          element={

      <RoleProtectedRoute allowedRole="faculty">

         <Dashboard />

      </RoleProtectedRoute>

   }
/>

      <Route
        path="/add-student"
        element={
      <RoleProtectedRoute allowedRole="faculty">

         <AddStudent />

      </RoleProtectedRoute>
   }
/>

      <Route
        path="/edit-student/:id"
        element={

      <RoleProtectedRoute allowedRole="faculty">

         <EditStudent />

      </RoleProtectedRoute>

   }
/>

      <Route
          path="/report/:id"
          element={
            <ProtectedRoute>
              <ReportCard />
            </ProtectedRoute>
          }
      />

      <Route
      path="/register"
      element={<Register />}
      />

      <Route
        path="/student-dashboard"
        element={

      <RoleProtectedRoute allowedRole="student">

         <StudentDashboard />

      </RoleProtectedRoute>

   }
/>

    </Routes>
    </BrowserRouter>
  )
}

export default App

// function App() {

//   return (

//     <div className="bg-black text-white h-screen flex items-center justify-center">

//       <h1 className="text-5xl font-bold">

//         Student Portal

//       </h1>

//     </div>

//   )

// }

// export default App