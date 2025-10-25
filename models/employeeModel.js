import mongoose from "mongoose";

const employeeSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    position:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    salary:{
        type:Number,
        required:true
    },
    dateOfJoining:{
        type:String,
        required:true,
        default:new Date()
    },
})

const EMPLOYEE=new mongoose.model('Employees',employeeSchema)

export default EMPLOYEE