const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.json({ 
        message: 'API REST Students con Node.js y SQLite3',
        endpoints: {
            'GET /students': 'Obtener todos los estudiantes',
            'GET /students/:id': 'Obtener estudiante por ID',
            'POST /students': 'Crear nuevo estudiante',
            'PUT /students/:id': 'Actualizar estudiante',
            'DELETE /students/:id': 'Eliminar estudiante'
        }
    });
});

app.get('/students', (req, res) => {
    const query = 'SELECT * FROM students ORDER BY id DESC';
    
    db.all(query, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({
            message: 'Students retrieved successfully',
            data: rows,
            total: rows.length
        });
    });
});

app.get('/students/:id', (req, res) => {
    const id = req.params.id;
    const query = 'SELECT * FROM students WHERE id = ?';
    
    db.get(query, [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Student not found' });
            return;
        }
        res.json({
            message: 'Student retrieved successfully',
            data: row
        });
    });
});

app.post('/students', (req, res) => {
    const { firstname, lastname, gender, age } = req.body;
    
    if (!firstname || !lastname || !gender || !age) {
        return res.status(400).json({ 
            error: 'All fields are required: firstname, lastname, gender, age' 
        });
    }
    
    const query = 'INSERT INTO students (firstname, lastname, gender, age) VALUES (?, ?, ?, ?)';
    
    db.run(query, [firstname, lastname, gender, age], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({
            message: `Student with id: ${this.lastID} created successfully`,
            id: this.lastID,
            data: { firstname, lastname, gender, age }
        });
    });
});

app.put('/students/:id', (req, res) => {
    const id = req.params.id;
    const { firstname, lastname, gender, age } = req.body;
    
    if (!firstname || !lastname || !gender || !age) {
        return res.status(400).json({ 
            error: 'All fields are required: firstname, lastname, gender, age' 
        });
    }
    
    const query = 'UPDATE students SET firstname = ?, lastname = ?, gender = ?, age = ? WHERE id = ?';
    
    db.run(query, [firstname, lastname, gender, age, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Student not found' });
            return;
        }
        res.json({
            message: `Student with id: ${id} updated successfully`,
            data: { id, firstname, lastname, gender, age }
        });
    });
});

app.delete('/students/:id', (req, res) => {
    const id = req.params.id;
    const query = 'DELETE FROM students WHERE id = ?';
    
    db.run(query, [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Student not found' });
            return;
        }
        res.json({
            message: `Student with id: ${id} has been deleted`
        });
    });
});

app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
    console.log(`API Endpoints available at http://localhost:${PORT}/`);
});