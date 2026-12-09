
import express from 'express'
import userRoutes from './Routes/UserRoutes.js'

const app = express()

app.use(express.json())

// Home route
app.get('/', (req, res) => {
    res.send('Backend is running successfully!')
})

// User routes
app.use('/api/users', userRoutes)

export default app
