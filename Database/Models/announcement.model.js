import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema({
  title: String,
  content: String,
  date: Date,
}, { timestamps: true });

export const Announcement = mongoose.model("announcements", announcementSchema);
export default Announcement;