import { Request, Response, NextFunction } from 'express';

interface ErrorResponse {
  status: number;
  message: string;
  stack?: string;
}

const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const response: ErrorResponse = {
    status: statusCode,
    message: err.message || 'Internal Server Error'
  };

  // 在开发环境中显示错误栈
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

export default errorHandler;