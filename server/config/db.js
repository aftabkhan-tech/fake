import mongoose from "mongoose";
const connectdb= async ()=>{
    try{
       mongoose.connect("mongodb://127.0.0.1:27017/port")
       console.log("databse connected")
    }catch(error){
        console.log(error)
    }
}
export default connectdb