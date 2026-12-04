const http = require('http');  // module import
const fs = require('fs');  //import module files system


const server = http.createServer((req, res) => {  //req and res are responce and request
    fs.readFile('index.html',(err,data) => 
    {
        if (err)
        {
            res.write("error");
            return ;
             


        }
        res.writeHead(200,{"content-type":"text/html"});
        res.end(data);

    });
    //print output to screen

});
 
server.listen(3000);   // port  3000