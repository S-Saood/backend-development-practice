import express from "express"
import connectDb from "../config/db.js"
import noteRouter from "../router/note.router.js"


const app = express()

app.use(express.json())
await connectDb()

app.use("/api", noteRouter)

export default app