const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Validation function
function validateStudent(data) {
    const errors = [];
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
        errors.push('Name is required and must be a non-empty string');
    }
    if (!data.age || typeof data.age !== 'number' || data.age < 0 || data.age > 120) {
        errors.push('Age is required and must be a number between 0 and 120');
    }
    if (!data.height || typeof data.height !== 'number' || data.height < 0) {
        errors.push('Height is required and must be a positive number');
    }
    if (!data.weight || typeof data.weight !== 'number' || data.weight < 0) {
        errors.push('Weight is required and must be a positive number');
    }
    if (!data.grade || typeof data.grade !== 'string' || data.grade.trim().length === 0) {
        errors.push('Grade is required and must be a non-empty string');
    }
    return errors;
}

app.get('/', (req, res) => {
    res.send('Hello, REST APIs!');
});

// 1: Get all students with pagination
// Endpoint: GET /api/students?page=1&limit=10
app.get('/api/students', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const [rows] = await pool.execute(
            'SELECT * FROM students LIMIT ? OFFSET ?',
            [limit, offset]
        );

        const [countRows] = await pool.execute('SELECT COUNT(*) as total FROM students');
        const total = countRows[0].total;

        res.json({
            students: rows,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 2: Get a student by ID
// Endpoint: GET /api/students/:id
app.get('/api/students/:id', async (req, res) => {
    try {
        const studentId = parseInt(req.params.id);
        if (isNaN(studentId)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        const [rows] = await pool.execute(
            'SELECT * FROM students WHERE id = ?',
            [studentId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 3: Create a new student
// Endpoint: POST /api/students
app.post('/api/students', async (req, res) => {
    try {
        const validationErrors = validateStudent(req.body);
        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation errors', errors: validationErrors });
        }

        const { name, age, height, weight, grade } = req.body;

        const [result] = await pool.execute(
            'INSERT INTO students (name, age, height, weight, grade) VALUES (?, ?, ?, ?, ?)',
            [name.trim(), age, height, weight, grade.trim()]
        );

        const [newStudent] = await pool.execute(
            'SELECT * FROM students WHERE id = ?',
            [result.insertId]
        );

        res.status(201).json(newStudent[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 4: Update a student by ID
// Endpoint: PUT /api/students/:id
app.put('/api/students/:id', async (req, res) => {
    try {
        const studentId = parseInt(req.params.id);
        if (isNaN(studentId)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        const validationErrors = validateStudent(req.body);
        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation errors', errors: validationErrors });
        }

        const { name, age, height, weight, grade } = req.body;

        const [result] = await pool.execute(
            'UPDATE students SET name = ?, age = ?, height = ?, weight = ?, grade = ? WHERE id = ?',
            [name.trim(), age, height, weight, grade.trim(), studentId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const [updatedStudent] = await pool.execute(
            'SELECT * FROM students WHERE id = ?',
            [studentId]
        );

        res.json(updatedStudent[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 5: Delete a student by ID
// Endpoint: DELETE /api/students/:id
app.delete('/api/students/:id', async (req, res) => {
    try {
        const studentId = parseInt(req.params.id);
        if (isNaN(studentId)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }

        const [result] = await pool.execute(
            'DELETE FROM students WHERE id = ?',
            [studentId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}/`);
});
