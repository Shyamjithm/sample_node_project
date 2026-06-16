import mongoose, { model } from "mongoose";

const userSchema = mongoose.Schema({
    name:{type:String,required:true},
    password:{type:String,required:true,minlength:6},
    email:{type:String,unique:true},
    dob:{type:Date,required:true},
    username:{type:String,required:true},
    phone:{ type:String, required:true, unique:true, minlength:10}
})

const user= mongoose.model('users',userSchema)

export default user