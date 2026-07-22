const express = require('express')
const morgan = require('morgan')
require('dotenv').config()
require('./db/connection')
const cors = require('cors')

const app = express()
const UserRoutes = require('./routes/userRoutes')
const JobRoutes = require('./routes/jobRoutes')
const ApplicationRoutes = require('./routes/applicationRoutes')

// middleware
app.use(morgan('dev'))
app.use(express.json())
app.use(cors())

// endpoints/routes
app.use('/api/user', UserRoutes)
app.use('/api/jobs', JobRoutes)
app.use('/api/applications', ApplicationRoutes)

app.get('/', (req, res) => {
    res.send({ message: 'CareerFinder API is running' })
})

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log("Server started successfully at port: ", port)
})
