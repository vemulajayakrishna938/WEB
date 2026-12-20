import express from 'express';

const app = express();

app.set('view engine', 'ejs');

// Array of objects
const students = [
    { name: 'Jaya Krishna', marks: 95 },
    { name: 'Hari', marks: 85 },
    { name: 'Mohan', marks: 90 },
    { name: 'Rahul', marks: 78 },
    { name: 'Kiran', marks: 88 }
];

// Home route
app.get('/', (req, res) => {

    res.render('students', { students });

});

// Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});