const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Fake data
let students = [
    { id: 1, name: 'Jackson Miller', age: 18, height: 172, weight: 62, grade: 'B+' },
    { id: 2, name: 'Willim Hamzer', age: 19, height: 168, weight: 58, grade: 'A' },
    { id: 3, name: 'Jacob Nithoer', age: 17, height: 175, weight: 65, grade: 'B' },
    { id: 4, name: 'Luter Kahhip', age: 20, height: 170, weight: 60, grade: 'A' },
    { id: 5, name: 'Togo Ualouer', age: 18, height: 178, weight: 68, grade: 'C+' },
    { id: 6, name: 'Prigozin Rozer', age: 19, height: 165, weight: 55, grade: 'B' },
    { id: 7, name: 'Rick grime', age: 17, height: 180, weight: 70, grade: 'A' },
    { id: 8, name: 'Bobby Maiier', age: 18, height: 173, weight: 63, grade: 'B+' },
];

app.get('/', (req, res) => {
    res.send('Hello, REST APIs!'); 
});

// // 1: Get all students
// // Endpoint: GET /students
app.get('/api/students', (req, res) => {
    res.json(students); 
});

// // 2: Get a student by ID
// // Endpoint: GET /students/:id
app.get('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// // 3: Create a new student
// // Endpoint: POST /api/students
app.post('/api/students', (req, res) => {
    const newStudent = req.body;
    newStudent.id = students.length ? students[students.length - 1].id + 1 : 1;
    students.push(newStudent);
    res.status(201).json(newStudent);
});

//// 4: Update a student by ID
// // Endpoint: PUT /api/students/:id
app.put('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);
    if (studentIndex !== -1) {
        students[studentIndex] = { id: studentId, ...req.body };
        res.json(students[studentIndex]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

//// 5: Delete a student by ID
/// // Endpoint: DELETE /api/students/id
app.delete('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId); 
    if (studentIndex !== -1) {
        const deletedStudent = students.splice(studentIndex, 1);
        res.json(deletedStudent[0]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}/`);
});
