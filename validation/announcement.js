import Joi from "joi";

const announcementValidation = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  date: Joi.date().required(),
});

export default announcementValidation;
