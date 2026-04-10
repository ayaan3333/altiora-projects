const { ZodError } = require('zod');

/**
 * Zod-based validation middleware factory.
 *
 * Usage:
 *   router.post('/', validateBody(myZodSchema), controller.create);
 *
 * On multipart/form-data (file uploads), req.body is parsed by multer
 * before this middleware runs, so the fields are available on req.body.
 *
 * On success: attaches the parsed (sanitized) data to req.validated
 * On failure: responds 400 with structured Zod error array
 */
const validateBody = (schema) => (req, res, next) => {
  try {
    req.validated = schema.parse(req.body);
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        error: 'Validation failed',
        issues: err.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      });
    }
    next(err);
  }
};

module.exports = validateBody;
