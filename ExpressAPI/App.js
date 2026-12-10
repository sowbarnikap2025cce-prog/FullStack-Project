import express from 'express'
import userRoutes from './Routes/UserRoutes.js'

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Backend is running successfully!')
})

app.use('/api/users', userRoutes)

export default app