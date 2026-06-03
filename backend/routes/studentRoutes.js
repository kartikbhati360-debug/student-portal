const router = require("express").Router()

const {

   addStudent,
   getStudents,
   updateStudent,
   deleteStudent

} = require("../controllers/studentController")

// create

router.post("/", addStudent)

// read

router.get("/", getStudents)

// update

router.put("/:id", updateStudent)

// delete

router.delete("/:id", deleteStudent)

module.exports = router