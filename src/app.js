require('dotenv').config()
const express = require('express')
const connectDb = require('./config/db')
const authRoute = require('./routes/auth.route')
const taskRoute = require('./routes/task.route')
connectDb();
const app = express();

app.use(express.json())
app.use('/uploads', express.static('uploads'))
app.use('/api/auth',authRoute)
app.use('/api/tasks', taskRoute)
module.exports = app;