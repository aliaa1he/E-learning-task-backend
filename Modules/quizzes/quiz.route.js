import express from "express";
import { createQuiz, getAllQuizzes,getQuizById, updateQuiz, deleteQuiz } from "../quizzes/quiz.controller.js";

const router = express.Router();

router.post("/createQuiz", createQuiz);
router.get("/getAllQuizzes", getAllQuizzes);
router.get("/getQuizById/:id", getQuizById);
router.put("/updateQuiz/:id", updateQuiz);
router.delete("/deleteQuiz/:id", deleteQuiz);

export default router;
