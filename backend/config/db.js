import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://madihahusain16_db_user:lgsI1HQ8zTlSPTl5@cluster0.r80rg9t.mongodb.net/Expense")
    .then(() => console.log("DB CONNECTED"));
}