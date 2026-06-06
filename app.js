const express = require('express');
const dotenv = require('dotenv');

const cookieParser = require('cookie-parser');

const connectToDB = require('./config/db');


const userRouter = require('./routes/user.routes');

const indexRouter = require('./routes/index.routes');

dotenv.config();

connectToDB();

const app = express();

app.set('view engine','ejs'); //doing this before any routes


app.use(express.json());

app.use(cookieParser());

app.use(express.urlencoded({extended:true}));

app.use('/',indexRouter);
// app.use('/user',indexRouter);

app.use('/user',userRouter); //it means /user/test


app.listen(3000,()=>{
    console.log("Server is running on port 3000\n");
});

