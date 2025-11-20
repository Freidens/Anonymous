const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        const con = await mongoose.connect('mongodb://localhost:27017/data')
        console.log(`MongoDB Connected: ${con.connection.host}`);
        } catch (error) {
        console.error(error);
        process.exit(1);    
        }
    };

module.exports = connectDB;