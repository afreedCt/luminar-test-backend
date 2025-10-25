import EMPLOYEE from "../models/employeeModel.js"

export const getAllEmployeesControlller=async(req,res)=>{
    try {
        const employee=await EMPLOYEE.find()
        res.status(201).json(employee)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const addEmployeeController=async(req,res)=>{
    // console.log(req.body)
    const {name,email,position,department,salary}=req.body
    try {
        // console.log(name,email,position,department,salary)
        
        const employee=await EMPLOYEE.create(req.body)

        res.status(201).json({success:true,body:req.body})
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const updateEmployeeController=async(req,res)=>{
    const {id}=req.params
    try {
        const updatedEmployee=await EMPLOYEE.findByIdAndUpdate({_id:id},req.body,{new:true})
        res.status(201).json(updatedEmployee)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const deleteEmployeeController=async(req,res)=>{
    const {id}=req.params
    try {
        const deletedEmployee=await EMPLOYEE.findByIdAndDelete({_id:id})

        res.status(201).json(deletedEmployee)
        
    } catch (error) {
        res.status(401).json(error.message)
    }
}