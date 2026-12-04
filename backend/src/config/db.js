const mongoose = require("mongoose");
let dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODBURL);
        console.log(" db connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;