import express from "express"
import {createNote, readAllNotes, readSingleNote, deleteNote, updateNote} from "../controller/note.controller.js"

const router = express.Router()

//test api
// router.get("/", test)


//create note api
router.post("/create", createNote)
export default router



//get all notes api
router.get("/readNotes", readAllNotes)




// /read single note from params 
router.get("/readSingleNote/:noteId", readSingleNote)



//delete a specific note 
router.delete("/deleteNote/:noteId", deleteNote)


//update note
router.put("/updateNote/:noteId", updateNote)