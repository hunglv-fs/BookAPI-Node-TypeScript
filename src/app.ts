import express from 'express';
import dotenv from 'dotenv';
import { bookRouter } from './routes/book.route';
import { AppError, globalErrorHandler } from './utils/errorHandler';

dotenv.config();
const app = express();
app.use(express.json());
app.use("/books", bookRouter);
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});
// Global error handler
app.use(globalErrorHandler);
const PORT  = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port http://localhost:${PORT}` ))