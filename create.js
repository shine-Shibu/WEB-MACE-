const db = require("./connect");

let sql = `
CREATE TABLE student1 (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20),
    age INT,
    course VARCHAR(20)
)
`;

db.query(sql, function (err, result) {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Student table created successfully!");
});