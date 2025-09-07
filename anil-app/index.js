const http = require("http");
http.createServer((req,res)=>{
 res.end("Welcome to anil website\n");
}).listen(5002,"0.0.0.0");

