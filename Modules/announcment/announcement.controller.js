import Announcement from "../../Database/Models/announcement.model.js";
import announcementValidation from "../../validation/announcement.js";
import { catchError } from "../../Middleware/catchErorr.js";

export const createAnnouncement= catchError (async (req, res) => {
    const { error } = announcementValidation.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const announcement = new Announcement(req.body);
    await announcement.save();
    res.status(201).json(announcement);

})


export const getAllannouncement = catchError(async (req, res) => {

    const announcements = await Announcement.find();
    res.status(200).json(announcements);
})

export const getAnnouncementById = catchError(async (req, res) => {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
        return res.status(404).json({ message: "Announcement not found" });
    }
    res.status(200).json(announcement);
})

export const updateAnnouncement = catchError(async (req, res) => {
    const { error } = announcementValidation.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!announcement) {
        return res.status(404).json({ message: "Announcement not found" });
    }
    res.status(200).json(announcement);
});

export const deleteAnnouncement = catchError(async (req, res) => {
    const announcement = await Announcement.findByIdAndDelete(req.params.id)
    if (!announcement) {
            return res.status(404).json({ message: "Announcement not found" });
        }
        res.status(200).json({ message: "Announcement deleted successfully" });
})