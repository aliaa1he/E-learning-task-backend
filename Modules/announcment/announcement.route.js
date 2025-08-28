import express from "express";
import { createAnnouncement, getAllannouncement,getAnnouncementById, updateAnnouncement, deleteAnnouncement } from "../announcment/announcement.controller.js";

const routerAnnounecment = express.Router();

routerAnnounecment.post("/createAnnouncement", createAnnouncement);
routerAnnounecment.get("/getAllannouncement", getAllannouncement);
routerAnnounecment.get("/getAnnouncementById/:id", getAnnouncementById)
routerAnnounecment.put("/updateAnnouncement/:id", updateAnnouncement);
routerAnnounecment.delete("/deleteAnnouncement/:id", deleteAnnouncement);

export default routerAnnounecment;
