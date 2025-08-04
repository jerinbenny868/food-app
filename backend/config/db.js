import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://jerinbenny2610:jerin3139687benny@cluster0.5xvmh.mongodb.net/food-del')
        .then(() => {
            console.log("DB Connected");
        })
}