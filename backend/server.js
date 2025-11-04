import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from './config/db.js';
import {authRouter} from './routes/authRoutes.js';



const app = express();
const port = process.env.PORT || 4000


//middlewares

app.use(cors({credentials: true}));
app.use(express.json());
app.use(cookieParser());


//API Endpoints
app.get('/', (req, res) => {
    res.send("testing")
})

app.use('/api/auth', authRouter);



connectDB();
app.listen(port, () => console.log("Server started on port " + port));