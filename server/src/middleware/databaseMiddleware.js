import { databaseIsConnected } from '../config/db.js';

export function requireDatabase(_req, res, next) {
  if (!databaseIsConnected()) {
    return res.status(503).json({
      message: 'Account service is temporarily unavailable. Please try again in a moment.'
    });
  }
  next();
}
