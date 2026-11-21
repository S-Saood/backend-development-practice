import {React, useState, useEffect} from "react"
import axios from "axios"

import Header from "./components/Header"
import NoteForm from "./components/NoteForm"
import Footer from "./components/Footer"
import NoteCard from "./components/NoteCard.jsx"

function App() {
  const[note, setNote] = useState({
    title: "",
    description : ""
  })
  const[allNotes, setAllNotes]= useState([])





  //note created api
  async function handleSubmit(event) {
    event.preventDefault()

    if(note._id){
      //if there is alredy id Update existing note
      const response = await axios.put(`/api/updateNote/${note._id}`,
      {
        title: note.title,
        description : note.description
      }
      )

      console.log(response.data.message)

      setNote({
      title: "",
      description: ""
    })

    } else {

      // create new note
      const response = await axios.post("/api/create", note)

    console.log(response.data.message)
    readAllNotes()

    setNote({
      title: "",
      description: ""
    })


    }

    readAllNotes()

   
  }



  //read all notes api
  async function readAllNotes() {
    const response = await axios.get("/api/readNotes")

    setAllNotes(response.data.data)
    
  }

  useEffect(()=>{
    readAllNotes()
  }, [])


//delete note api
  async function deleteNote(id) {
    
    const response = await axios.delete(`/api/deleteNote/${id}`)

    console.log(response.data.message)
    console.log(response.data.data)
    readAllNotes()
  }



  async function updateNote(item) {
    
    // /updateNote/:noteId

    setNote({
      _id: item._id,
      title : item.title, 
      description: item.description
    })

  }


  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />


      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[350px_1fr]">

          {/* Left Side - Form */}
          <div>
            <NoteForm 
            handleSubmit={handleSubmit}
            note={note}
            setNote={setNote}
            />
          </div>

          {/* Right Side - Notes */}
          <div>
            <h2 className="mb-5 text-xl font-semibold">
              Your Notes
            </h2>

            <div className="flex flex-wrap gap-5">
            {allNotes.map((item)=>{
              return (
                <NoteCard 
                item={item}
                deleteNote={deleteNote}
                updateNote={updateNote}/>
              )
            })}
              
            
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App