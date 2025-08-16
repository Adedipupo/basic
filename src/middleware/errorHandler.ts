import type { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  status?: number;
}

export default (err: CustomError, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
};