import { Request, response, Response } from 'express';
import { pool } from '../config/db';
import { CreateStudentDTO, Student } from '../types/student.types';
import { ResultSetHeader, RowDataPacket } from 'mysql2';

// Create student
export const createStudent = async (req: Request<{}, {}, CreateStudentDTO>, res: Response): Promise<void> => {
    try {
        const { name, email, age, course } = req.body;

        const query = `
        INSERT INTO students (name, email, age, course)
        VALUES (?, ?, ?, ?)
        `;

        const [result] = await pool.execute(query, [name, email, age, course]);

        res.status(201).json({
            message: 'Student created successfully',
            result,
        });
    } catch (error) {
        console.log('error in createStudent:', error)
        res.status(500).json({ error: 'Something went wrong! Please try again.' });
    }
};

// get all students
export const getAllStudents = async (req: Request, res: Response): Promise<void> => {
    try {
        const query = `SELECT * FROM students`;
        const [rows] = await pool.execute<Student[] & RowDataPacket[]>(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Something went wrong! Please try again.' });
    }
};

// get student by ID
export const getStudentById = async (req: Request<{ studentId: string }>, res: Response) => {
    try {
        const { studentId } = req.params;
        const query = `SELECT * FROM students WHERE id = ?`;

        const [rows] = await pool.execute<Student[] & RowDataPacket[]>(query, [studentId]);

        if (rows.length === 0) {
            res.status(404).json({
                message: 'Student not found',
            });
            return;
        }

        res.status(200).json({
            message: 'Student fetched successfully',
            result: rows[0],
        });
    } catch (error) {
        res.status(500).json({ error: 'Something went wrong! Please try again.' });
    }
};

// update student
export const updateStudent = async (
    req: Request<{ studentId: string }, {}, CreateStudentDTO>,
    res: Response,
): Promise<void> => {
    try {
        const { studentId } = req.params;
        const { name, email, age, course } = req.body;

        const query = `
        UPDATE students
        SET name = ?, email = ?, age = ?, course = ?
        WHERE id = ?
        `;

        const [result] = await pool.execute<ResultSetHeader>(query, [name, email, age, course, studentId]);

        if (result.affectedRows === 0) {
            res.status(404).json({
                message: 'Student not found',
            });
            return;
        }

        res.status(200).json({ message: 'Student updated successfully' });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Something went wrong! Please try again.' });
    }
};

// delete student
export const deleteStudent = async (req: Request<{ studentId: string }>, res: Response): Promise<void> => {
    try {
        const { studentId } = req.params;

        const query = `DELETE FROM students WHERE id = ?`;
        const [result] = await pool.execute<ResultSetHeader>(query, [studentId]);

        if (result.affectedRows === 0) {
            res.status(404).json({
                message: 'Student not found',
            });
            return;
        }
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Something went wrong! Please try again.' });
    }
};
