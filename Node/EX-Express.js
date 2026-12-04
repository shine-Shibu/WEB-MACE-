const express = require('express');
const app = express(); // Creates an Express application

// Read form data sent from an HTML form and store it in req.body.
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <html>
        <body>
        Welcome to Express.js Working
        <br>
        <a href="/accept">Student Details</a>
        </body>
        </html>
    `);
});

app.get('/accept', (req, res) => {
    res.send(`
        <html>
        <body>
        <form action="/display" method="POST">
            Roll Number:
            <input type="text" name="rollno"><br><br>

            Name:
            <input type="text" name="name"><br><br>

            <button type="submit">Submit</button>
        </form>
        </body>
        </html>
    `);
});

app.post('/display', function(req, res) {
    // req.body allows the server to retrieve submitted data.
    const rollno = req.body.rollno;
    const name = req.body.name;

    res.send(`
        <h2>Details you entered are </h2>

        <p>Roll Number is : ${rollno}</p>

        <p>Student Name: ${name}</p>

        <a href="/accept">Go Back</a>
    `);
});

app.listen(3006, function() {
    console.log("Server running at http://localhost:3006");
});