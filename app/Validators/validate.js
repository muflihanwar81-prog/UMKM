/**
 * Creates a request validation middleware using a validator callback.
 * The validator receives req and should return an array of error messages (empty if valid).
 */
export function validate(validatorFn) {
  return (req, res, next) => {
    const errors = validatorFn(req) || [];
    if (errors.length > 0) {
      return res.status(422).json({
        success: false,
        message: 'Validasi gagal',
        errors,
      });
    }
    return next();
  };
}

export default validate;
