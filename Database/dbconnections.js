import mongoose from "mongoose"

const myConnection = mongoose.connect("mongodb+srv://Aliaa:12345@cluster0.q5izj.mongodb.net/E-learning?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("MongoDB is connected successfully"))
  .catch(err => console.log(err));

