import express from 'express'
import { addEmployeeController, deleteEmployeeController, getAllEmployeesControlller, updateEmployeeController } from '../controllers/employeeController.js'

const router=express.Router()

router.get('/all-employees',getAllEmployeesControlller)
router.post('/add-employee',addEmployeeController)
router.put('/edit-employee/:id',updateEmployeeController)
router.delete('/delete-employee/:id',deleteEmployeeController)

export default router