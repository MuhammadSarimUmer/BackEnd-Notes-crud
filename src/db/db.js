const mongosose = require('mongoose')

async function connectDB() {

    await mongosose.connect(process.env.DB_URI)

    console.log("Database Has Been Connected")


}

module.exports = connectDB