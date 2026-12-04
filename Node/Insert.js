const connectdb = require("./connect");

async function insertStudent() {
    let conn;



    try {
        conn = await connectdb();

        let sql = "INSERT INTO student (name, age, course) VALUES ('raju', 30, 'mca')";

        let result = await conn.execute(sql);

        console.log("Record inserted successfully!");
       

    } catch (e) {
        console.log(e);
    } finally {
        if (conn) {
            await conn.end();
        }
    }
}

insertStudent();

