
import express from 'express';
import { getStudents, createStudent } from '../Controller/Students.js';
import upload from '../middlewares/Addfile.js';

let route = express.Router();

route.get('/', getStudents);

route.post('/student', upload.single('image'), createStudent);

export default route;
