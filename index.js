let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors');
let dotenv = require('dotenv')
let bodyParser = require('body-parser');

let schoolRouter = require('./Router/schoolRouter');
let userRouter = require('./Router/userRouter');
dotenv.config();


const app=express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api/school', schoolRouter);
app.use('/api/user', userRouter);


mongoose.connect(process.env.DATA_BASE_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>{
    console.log("Database connected successfully");
    app.listen(process.env.SERVER_PORT || 5000,()=>{
        console.log(`Server is running on port ${process.env.SERVER_PORT || 5000}`);
    })
}).catch((err)=>{
    console.log("Database connection failed", err);
})

