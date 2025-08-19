const express = require('express')
const app = express()
const PORT = process.env.PORT || 5000
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const postRoutes = require('./routes/posts')

dotenv.config()
const MONGO_URI = process.env.MONGO_URI

app.use(express.json())
app.use(cors())
app.use(express.static('public'))

// Routes
app.use('/posts', postRoutes)

// Database Connection
mongoose
    .connect(MONGO_URI)
    .then(() => console.log('Connecting to database successfully...'))
    .catch(error => console.log(error.message))

app.get('/', (req, res) => {
    res.send('API is running...')
})

app.get('/api/test', (req, res) => {
    res.send('Hello from the server!')
})


app.listen(PORT, () => {
    console.log('Server is running...')
})