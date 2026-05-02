import { Router } from 'express';
import {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
} from '../controllers/student.controller';

const router = Router();

router.post('/', createStudent);
router.get('/', getAllStudents);
router.get('/:studentId', getStudentById);
router.put('/:studentId', updateStudent);
router.delete('/:studentId', deleteStudent);

export default router;