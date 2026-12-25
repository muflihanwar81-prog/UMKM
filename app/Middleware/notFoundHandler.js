/**
 * Handles unmatched routes with a consistent JSON 404 response.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
}

export default notFoundHandler;
