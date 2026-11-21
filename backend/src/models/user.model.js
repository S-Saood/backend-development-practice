import mongoose from "mongoose"


//schema
const noteSchema = new mongoose.Schema({
  title: {
    type : String, 
    required : true,
    trim : true,
  }, 
  description : {
    type :String, 
    required: true,
    trim: true,
  }, 
}, {timestamps : true})




//model db
const NoteModel = mongoose.model("Note", noteSchema)

export default NoteModel
