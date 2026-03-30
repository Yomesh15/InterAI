import express from "express"
import dotenv from "dotenv"
import connectDB from "./ConnectDB/connectDB.js"
import UserRoute from "./Routes/user.route.js"
import AnswerRoute from "./Routes/answer.route.js"
import MessageRoute from "./Routes/message.route.js"
import cors from "cors"
import cookieParser from "cookie-parser"

dotenv.config()

connectDB()

const app = express()

app.use(cors({ origin: "http://localhost:5173", credentials: true }))

app.use(express.json())
app.use(cookieParser())

app.use("/api", UserRoute)
app.use("/api", MessageRoute)
app.use("/api", AnswerRoute)

app.get("/", (req, res) => {
    res.send("Hello")
})

const PORT = process.env.PORT || 2006

app.listen(PORT, () => {
    console.log(`Backend at http://localhost:${PORT}`)
})