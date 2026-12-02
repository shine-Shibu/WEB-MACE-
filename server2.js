const http = require('http');  // module import

const server = http.createServer((req, res) => {  //req and res are responce and request

    res.write('Hello World');      //print output to screen

    res.end();

});
 
server.listen(3000);   // port  3000