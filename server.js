const http = require('http');

const fs = require('fs');

const path = require('path');
const { fileURLToPath } = require('url');


const port = 6867;

const server = http.createServer((req,res)=>{
     
  const pathFile =  path.join(__dirname,req.url === '/'? "index.html" : req.url)
    console.log(pathFile);
    
    const exName = String(path.extname(pathFile)).toLowerCase()


    const mimeTypes = {
        '.html' : 'text/html',
        '.css' : 'text/css',
        '.js' : 'text/javascript',
        '.png' : 'image/png'
    }
   

    const contentType = mimeTypes[exName] || 'application/octet-stream';


    fs.readFile(pathFile,(err,content)=>{
        if(err){
        if(err.code === 'ENOENT'){
             res.writeHead(404,{'Context-Type':'text/html'});
             res.end("404:file not found Brooo")
        }
    }
        else{
            res.writeHead(200,{'Content-Type': contentType});
            res.end(content,'utf-8');
        }
    })
})

server.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
    
})