const express = require("express");
const app = express();

function nextMiddleware1(req, res, next) {
  console.log("I am a middleware");
  next();
}

function standardExpressCallback(
  requestObject,
  responseObject,
  nextMiddleware,
) {
  console.log("I am a standard Express function");
  responseObject.send("<h1>Hello Workd</h1>");
}

// app.get('/', (req, res)=>{
//     res.send('<h1>Hello World</h1>')
// })

app.get("/", nextMiddleware1, standardExpressCallback);

app.listen(3000);
