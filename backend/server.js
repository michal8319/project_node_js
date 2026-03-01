import server from "./app.js"
import { connectDB } from "./config/db.js"

connectDB()

server.listen(5000, () => {
    console.log('server running on http://localhost:5000')
})