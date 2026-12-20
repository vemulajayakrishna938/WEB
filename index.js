import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = 3005;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// GET request
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'index.html'));
});

// POST request
app.post('/submit', (req, res) => {

```
const data = {
    name: 'Vemula Jaya Krishna',
    age: 20,
    clg: 'University'
};

res.json(data);
```

});

// Start server
app.listen(port, () => {
console.log(`The server is running on port ${port}`);
});
