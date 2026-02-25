import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    username:{
      type : String,
      requires=true,
      unique:true,
      lowercase:trye
    },
    email:{
      type : String,
      requires=true,
      unique:true,
      lowercase:trye
    },
    password: {
      type: string,
      required: true,
    }
  },{timestamps : true})

export const User= mongoose.model("User",userSchema)