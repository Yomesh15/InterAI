import express from "express"
import { SendMessage } from "../Controller/message.controller.js"

const router = express.Router()

router.post("/message",SendMessage)

export default router