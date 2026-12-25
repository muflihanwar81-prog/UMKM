/**
 * Global Express error-handling middleware.
 */
export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Terjadi kesalahan pada server',
  });
}

export default errorHandler;
