// routes/answerRoutes.js
import express from "express"
import { saveAnswers } from "../Controller/answer.controller.js";


const router = express.Router();

router.post("/answer", saveAnswers);


export default router