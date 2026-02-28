const mongoose = require('mongoose')
// wTgloK4E01gajnpP
async function connectDB() {
    await mongoose.connect("mongodb+srv://dbsuer:wTgloK4E01gajnpP@practice.vxg0qxa.mongodb.net/practice-database")
    console.log("Database Has Been Connected")

}


module.exports = connectDB