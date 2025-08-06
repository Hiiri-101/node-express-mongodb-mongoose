const express = require('express')
const taskRoutes = require('./routes/taskRoutes')
const connectDB = require('./db')
const port = 3000

connectDB()
const app = express()
app.use(express.json())
app.use('/api/tasks', taskRoutes)


app.listen(port, () => {
  console.log(`Sovellus kuuntelee porttia ${port}`)
})