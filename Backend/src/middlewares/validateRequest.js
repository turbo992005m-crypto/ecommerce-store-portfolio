/** Validate one request section and expose the parsed value to the handler. */
module.exports = function validateRequest(schema, section = "body") {
    return (req, res, next) => {
        const result = schema.safeParse(req[section]);
        if (!result.success) {
            return res.status(422).json({
                message: "Validation failed",
                errors: result.error.flatten().fieldErrors
            });
        }

        req[`validated${section[0].toUpperCase()}${section.slice(1)}`] = result.data;
        return next();
    };
};
