import express from "express";
import router from "./Modules/quizzes/quiz.route.js";
import "./Database/dbconnections.js";
import routerAnnounecment from "./Modules/announcment/announcement.route.js";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/quizzes", router);
app.use("/api/announcement",routerAnnounecment);
app.listen(3000, () => {
    console.log(`Server running on port 3000`);
});