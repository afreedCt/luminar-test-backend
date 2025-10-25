import mongoose from "mongoose";

const connectDB=()=>{
    const connectionString=process.env.MONGODB_CONNECTION_STRING
    mongoose.connect(connectionString).then((res)=>{
        console.log("connected DB")
    }).catch((err)=>{
        console.log("error to connect DB : ",err)
    })
}

export default connectDB