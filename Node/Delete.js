
const connectdb = require("./connect");

async function deleteStudent() {
    let conn;

    try {
        conn = await connectdb();

        let sql = "DELETE FROM student WHERE name = 'raju'";

        let result = await conn.execute(sql);

        console.log("Record deleted successfully!");
        console.log("Rows deleted:", result[0].affectedRows);

    } catch (e) {
        console.log(e);
    } finally {
        if (conn) {
            await conn.end();
        }
    }
}

deleteStudent();