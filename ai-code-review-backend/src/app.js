import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import codeRoutes from './routes/codeRoutes.js';
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use('/api', codeRoutes);
export { app };