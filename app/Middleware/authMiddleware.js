import config from '../../config/index.js';

/**
 * Placeholder authentication middleware for protected API routes.
 */
export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Token autentikasi tidak ditemukan',
    });
  }

  if (!config.auth.jwtSecret) {
    return res.status(500).json({
      success: false,
      message: 'Konfigurasi JWT_SECRET belum diatur',
    });
  }

  return next();
}

/**
 * Role-based authorization middleware factory.
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Anda tidak memiliki akses ke resource ini',
      });
    }
    return next();
  };
}
