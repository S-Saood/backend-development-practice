function NoteCard({ item, deleteNote, updateNote }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-slate-900 p-5 transition-all duration-300 hover:border-slate-600 hover:bg-slate-800/80 hover:shadow-xl hover:shadow-black/20">

      {/* Title */}
      <div>
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-white break-words">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-7 text-slate-400 whitespace-pre-wrap break-words">
          {item.description}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-700/60 pt-4">

        <button
          onClick={() => updateNote(item)}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400"
        >
          Edit
        </button>

        <button
          onClick={() => deleteNote(item._id)}
          className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:border-red-500/40 hover:bg-red-500/20"
        >
          Delete
        </button>

      </div>
    </div>
  )
}

export default NoteCard