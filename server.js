// configuring .env variables
require('dotenv').config();
const database = require('./Database/database');
const bodyParser = require('body-parser');
const cookieParser=require('cookie-parser');

// need to set this for oracledb connection pool
process.env.UV_THREADPOOL_SIZE = 10;

const PORT = process.env.PORT;

const express = require('express');
const app = express();
const path = require('path');
//const cors = require('cors');
//const corsOptions = require('./config/corsOptions');
const { logger } = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const verifyJWT = require('./middleware/verifyJWT');

// custom middleware logger
app.use(logger);
//middleware for cookies
app.use(cookieParser());

// Cross Origin Resource Sharing
//app.use(cors(corsOptions));

// built-in middleware to handle urlencoded form data
app.use(express.urlencoded({ extended: false }));

app.use(bodyParser.urlencoded({ extended: true }));

// built-in middleware for json 
app.use(express.json());

//serve static files
app.use('/',express.static(path.join(__dirname, '/public')));
app.set('view engine', 'ejs');


//JWTauthorization
//useing my custom verification middleware which reads jwt cookie from user


//route suru

app.get('/',(req, res) => 
{
        res.render('login');
});
//login page a ID and PASSWORD dite hobe.Correct ta dile ->then router will provide me with Jason web token.
//.prottek response a oita use korte hobe 
app.use('/login', require('./routes/authorization'));
//login er por sobsomoy amr verification lagbe
//nahole hobema


app.use(verifyJWT);

app.use('/student',require('./routes/student'))































app.all('*', (req, res) => {
    if (req.accepts('html')) {
        res.sendFile(path.join(__dirname, 'views', '404.html'));
    } else if (req.accepts('json')) {
        res.json({ "error": "404 Not Found" });
    } else {
        res.type('txt').send("404 Not Found");
    }
});

app.use(errorHandler);
app.listen(PORT, async () => {

    try{
        // create database connection pool, log startup message
        await database.startup();
        console.log(`listening on http://localhost:${PORT}`);
    } catch(err) {
        console.log("Error starting up database: " + err);
        process.exit(1);
    }
});



process
    .once('SIGTERM', database.shutdown)
    .once('SIGINT',  database.shutdown);