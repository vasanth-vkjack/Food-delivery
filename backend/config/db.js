import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://vasanth:vasanth123@cluster0.g37a1ic.mongodb.net/HashTagFoods')
        .then(() => console.log('DB CONNENCTED'))
}
