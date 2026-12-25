export const authConfig = {
  jwtSecret: process.env.JWT_SECRET || '',
  expiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
