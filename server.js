const app = require('./src/app')
const connectDB = require('./src/db/db')
require('dotenv').config()

const PORT = 3000

async function startServer() {

    try {
        await connectDB()
        await app.listen(PORT, () => {

            console.log(`Server is running on port ${PORT}`)

        })
    }
    catch (err) {
        console.log(err)
    }

}

startServer()