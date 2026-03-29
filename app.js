const express = require('express');
const userRouter = require('./routes/user.routes');
const dotenv = require('dotenv');

dotenv.config();

const indexRouter = require('./routes/index.routes');

const cookieParser = require('cookie-parser');

const connectToDB = require('./config/db');

connectToDB();

const app = express();


app.use(express.json());

app.use(cookieParser());

app.use(express.urlencoded({extended:true}));

app.use('/',indexRouter);
app.use('/user',indexRouter);

app.set('view engine','ejs');

app.use('/user',userRouter); //it means /user/test


app.listen(3000,()=>{
    console.log("Server is running on port 3000\n");
});

