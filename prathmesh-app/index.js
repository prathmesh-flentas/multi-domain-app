const http = require("http");
http.createServer((req,res)=>{
 res.end("Welcome to prathmesh website\n");
}).listen(5001,"0.0.0.0");

