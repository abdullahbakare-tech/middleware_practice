const express = require("express");
const app = express();
//Defined the first express function that is to be executed.
app.use(errorHandler);
app.use(nextMiddleware1);

function nextMiddleware1(req, res, next) {
  console.log("I am a middleware");
  next();
}

function errorHandler(err, req, res, next) {
  if (err) {
    res.send("<h1>There was an error, please try again.</h1>");
   
  }
}

function standardExpressCallback(req, res, next) {
  console.log("I am a standard Express function");
  res.send("<h1>Hello Workd</h1>");
  next();
}

// app.get('/', (req, res)=>{
//     res.send('<h1>Hello World</h1>')
// })

app.get("/", (req, res, next) => {
  console.log("I am the standard Express function");
  res.send("<h1>Hello World</h1>");
  next();
});


app.listen(3000);
