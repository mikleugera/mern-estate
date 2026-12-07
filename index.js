import cookieParser from 'cookie-parser';
import express from 'express';
import mongoose from 'mongoose';
import process from 'node:process';
import AuthRouter from './routes/auth.route.js';
import ListingRouter from './routes/listing.route.js';
import UserRouter from './routes/user.route.js';
import path from 'path';

process.loadEnvFile();

mongoose.connect(process.env.MONGODB_URI).then(() => {
    try {
        console.log('Connect to MongoDB');    
    } catch (error) {
        console.log(error);
    }   
})

const __dirname = path.resolve();
const app = express();

app.use(express.json());
app.use(cookieParser());
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

app.use('/api/user', UserRouter)
app.use('/api/auth', AuthRouter)
app.use('/api/listing', ListingRouter)

app.use(express.static(path.join(__dirname, '/client/dist')))

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'))
})

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message
    })
})