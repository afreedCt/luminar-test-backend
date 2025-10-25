import express from 'express'
import dotenv from 'dotenv'
import connectDB from './Config/DbConfig.js'
dotenv.config()
connectDB()
import cors from 'cors'
import router from './routes/router.js'

const app=express()

app.use(express())
app.use(express.json())
app.use(cors())

app.use('/',router)


const PORT=process.env.PORT

app.listen(PORT,()=>console.log("Server running at "+PORT))