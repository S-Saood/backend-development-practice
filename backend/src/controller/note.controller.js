import NoteModel from "../models/user.model.js"


//test controller
const test = (req, res)=>{
  res.send("hellow orld")
}


//create controller
const createNote = async (req, res)=>{
  
  const {title, description} = req.body

  const createNote = await NoteModel.create({
    title, 
    description
  })

  return res.status(201).json({
    message: "Note created successfully",
    data: {
      id : createNote._id,
      title: createNote.title,
      description: createNote.description,
      createdAt: createNote.createdAt
    }
  })
}



//read all notes controller
const readAllNotes = async (req, res)=>{
  const notes = await NoteModel.find()

  return res.status(200).json({
    message : "Notes fetched successfully",
    data: notes
  })
}




//read single note
const readSingleNote = async (req, res)=>{

  const {noteId} = req.params

  if(!noteId) { 
    return res.status(400).json({
      message : "Note id is required"
    })
  }

  const singleNote = await NoteModel.findById(noteId)

  return res.status(200).json({
    message : "Single Note fetched successfully",
    data: {
      singleNote
    }
  })
}


//delete specific note
const deleteNote = async (req, res)=>{
  const {noteId} = req.params

  if(!noteId){
    return res.status(400).json({
      message: "Note is is required"
    })
  }

  const deleteN = await NoteModel.findByIdAndDelete(noteId)


  return res.status(200).json({
    message : "Note deleted successfully",
    data: deleteN
  })


}


//update note
const updateNote = async(req, res)=>{
  const{title, description} = req.body
  const{noteId} = req.params

  if(!noteId){
    return res.status(400).json({
      message : "Note id is required"
    })
  }

  const updateN = await NoteModel.findByIdAndUpdate(noteId, {
    title, 
    description
  })


  return res.status(200).json({
    message: "Note updated successfully",
    data: updateN
  })
}


export {createNote, readAllNotes, readSingleNote, deleteNote, updateNote}
