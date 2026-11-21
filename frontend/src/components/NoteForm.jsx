import {React, useState} from "react"

function NoteForm({handleSubmit, note, setNote}) {
  


  







  return (
    <form onSubmit={handleSubmit}
    className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <h2 className="mb-5 text-xl font-semibold">
        Create a new note
      </h2>

      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium">
          Title
        </label>

        <input
        onChange={(event)=> 
        setNote({
          ...note,
          title: event.target.value
        })}
          value={note.title}
          type="text"
          placeholder="Enter note title..."
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-lime-400"
        />
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium">
          Description
        </label>

        <textarea
        onChange={(event)=> 
          setNote({
            ...note,
            description: event.target.value
        })}
          value={note.description}
          rows="5"
          placeholder="Write your note here..."
          className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-lime-400"
        />
      </div>

      <button 
        type="submit"
        className="w-full rounded-lg bg-lime-400 py-3 font-semibold text-slate-950 transition hover:bg-lime-300"
      >
        Add Note
      </button>
    </form>
  )
}

export default NoteForm