module.exports = function (allowedRoles) {
    return (req, res, next) => {

        const role = req.headers.role;

        if (!allowedRoles.includes(role)) {
            return res.status(403).json({
                message: "Недостаточно прав"
            });
        }

        next();
    };
};