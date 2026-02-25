import mongoose from 'mongoose'
import { User } from './user.models'

const todoSchema = new mongoose.Schema(
  {
    contet:{
      type: String,
      required: true,
    },
    complete:{
      type: Boolean,
      required: true
    },
    createdBy:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
    subTodos:[
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subTodos"
      }
    ], //Arrays of SubTodos
  },
  {timestamps : true}
  )

export const Todo= mongoose.model("Todo",todoSchema)
