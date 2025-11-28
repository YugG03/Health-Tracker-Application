import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';


export interface AuthRequest extends Request {
userId?: string;
}


export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
const token = req.header('Authorization')?.replace('Bearer ', '');
if (!token) return res.status(401).json({ message: 'No token' });
try {
const payload = jwt.verify(token, JWT_SECRET) as any;
req.userId = payload.id;
next();
} catch (err) {
return res.status(401).json({ message: 'Invalid token' });
}
}