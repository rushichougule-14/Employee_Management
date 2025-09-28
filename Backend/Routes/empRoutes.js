const express = require("express");
const router = express.Router();
// const pool = require("../Config/db");  // assuming your db file is db.js

const EmpController = require("../Controllers/EmpController");


router.get("/",EmpController.getAllEmp);
router.get("/:empId",EmpController.getEmpById);
router.post("/add",EmpController.createEmployee);
router.put("/:empId",EmpController.UpdateEmployee);
router.delete("/:empId",EmpController.DeleteEmp);

module.exports = router