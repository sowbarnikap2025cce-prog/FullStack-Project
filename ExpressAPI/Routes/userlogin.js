import express from 'express'

import {
    register,
    login,
    profile
} from '../Controller/register.js'

import rolebase from '../Middleware/rolebase.js'

const router = express.Router()

// Register route
router.post('/admin', rolebase('admin'), register)

// Home route
router.get('/home', rolebase('admin', 'Student', 'Teacher'), login)

// Profile route
router.post('/profile', profile)

export default router