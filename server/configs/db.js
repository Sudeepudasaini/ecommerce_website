import mongoose from "mongoose";

const connectDB= async ()=>{
    try {
        mongoose.connection.on('connected', ()=>console.log("Database Connected")
    );
    // await mongoose.connect(`${process.env.MONGODB_URI}/finalshop`)
await mongoose.connect(process.env.MONGODB_URI, {
  dbName: "finalshop",
});


} catch (error) {
        console.error(error.message);
    }
}
export default connectDB;