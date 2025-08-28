import Quizzes from "../../Database/Models/quize.model.js";
import quizValidation from "../../validation/quizValidation.js";
import { catchError } from "../../Middleware/catchErorr.js";

export const createQuiz = catchError (async (req, res) => {
    const { error } = quizValidation.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const quiz = new Quizzes(req.body);
    await quiz.save();
    res.status(201).json(quiz);

})


export const getAllQuizzes = catchError(async (req, res) => {

    const quizzes = await Quizzes.find();
    res.status(200).json(quizzes);
})

export const getQuizById = catchError(async (req, res) => {
    const quiz = await Quizzes.findById(req.params.id);
    if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
    }
    res.status(200).json(quiz);
})

export const updateQuiz = catchError(async (req, res) => {
    const { error } = quizValidation.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const quiz = await Quizzes.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    if (!quiz) {
        return res.status(404).json({ message: "Quiz not found" });
    }
    res.status(200).json(quiz);
});

export const deleteQuiz = catchError(async (req, res) => {
    const quiz = await Quizzes.findByIdAndDelete(req.params.id)
    if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }
        res.status(200).json({ message: "Quiz deleted successfully" });
})