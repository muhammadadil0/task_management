const mongoose = require('mongoose')


const taskSchema = new mongoose.Schema({

     title:String,
     description:String,
     status:{
        type:String,
        enum:["pending","in-progress","complete"],
        default:"pending"
     },
     priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
     },
     dueDate:Date,
     file:String,
     user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
     },
     createdAt:{
      type:Date,
      default:Date.now
     }

})

const taskModel = mongoose.model("task",taskSchema)


module.exports = taskModel;