import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest } from '../types';

interface DecodedToken {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

export const protect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  let token: string | undefined;

  // 1. Read from cookies only
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || 'supersecretjwtkeyforphase1tracker';
    const decoded = jwt.verify(token, secret) as DecodedToken;

    // Attach user payload to request
    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    console.error('JWT Verification Error:', (error as Error).message);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};
