import Joi from "joi";

const quizValidation = Joi.object({
    title: Joi.string().required(),
    topics: Joi.array().items(Joi.string()).required(),
    date: Joi.date().required(),
    questions: Joi.array().items(Joi.string()).required(),
    type: Joi.string().valid("unit quiz", "assignment").required(),
});
export default quizValidation;
