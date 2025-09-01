const db = require('./database');

const sampleStudents = [
    { firstname: 'Juan', lastname: 'Pérez', gender: 'male', age: 20 },
    { firstname: 'María', lastname: 'González', gender: 'female', age: 22 },
    { firstname: 'Carlos', lastname: 'López', gender: 'male', age: 19 },
    { firstname: 'Ana', lastname: 'Martínez', gender: 'female', age: 21 }
];

console.log('Insertando datos de ejemplo...');

sampleStudents.forEach((student, index) => {
    db.run(
        'INSERT INTO students (firstname, lastname, gender, age) VALUES (?, ?, ?, ?)',
        [student.firstname, student.lastname, student.gender, student.age],
        function(err) {
            if (err) {
                console.error('Error inserting student:', err.message);
            } else {
                console.log(`✅ Student ${student.firstname} ${student.lastname} inserted with ID: ${this.lastID}`);
            }
            
            if (index === sampleStudents.length - 1) {
                db.close(() => {
                    console.log('✨ Database initialized successfully!');
                });
            }
        }
    );
});