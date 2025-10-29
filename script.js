const express = require('express');
const path = require('path');
const morgan = require('morgan');
const errorhandler = require('errorhandler');

const app = express();

const PORT = 3000;

// Function 1: Logging Middleware
// function loggingMiddleware(req, res, next) {
//     console.log(`Incoming request URL: ${req.url}`); // A little more descriptive text is nice!
//     next();
// }

function authorisationMiddleware(req, res, next) {
    if(Math.random() < 0.5){
        res.send("Bad luck! Try next time!");
    }
    else{
        next();
    }

}

const staticFileMiddleare = express.static(path.join(__dirname, 'images'));

// for task 4!
// function errorMiddleware(req, res, next){
//     res.status(404).send('File not found');
// }

function timeStampMiddleware(req, res, next){
    const date = new Date();
    console.log(date);
    next();
}

function authorisation(req, res, next){
    req.headers.authorisation = 'thisIsTheAuthorisation';
    next();
}


function authorisationCheck(req, res, next){
    if(!req.headers.authorisation){
        res.status(404).send('error');
    }
    else{
        next();
    }
   
}


// Then use it:
app.use(morgan('dev'));
app.use(authorisationMiddleware);
app.use(staticFileMiddleare);
app.use(timeStampMiddleware);
app.use(authorisation);
app.use(authorisationCheck);


app.get('/', (req, res) => {
    res.send("Hello world!");
});

app.use(errorhandler());

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
    console.log
});