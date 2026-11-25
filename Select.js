const connectdb = require("./connect");

async function selectStudent() {
    let conn;

    try {
        conn = await connectdb();

        let sql = "SELECT * FROM student";

        let result = await conn.execute(sql);

        console.log("Student Records:");
        console.table(result[0]);

    } catch (e) {
        console.log(e);
    } finally {
        if (conn) {
            await conn.end();
        }
    }
}

selectStudent();