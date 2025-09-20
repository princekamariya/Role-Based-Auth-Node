const authorizeRoles = (allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            console.log(req.user.role);
            console.log(allowedRoles);
            

            return res.status(403).json({ error: "Access denied" });
        }
        next();
    };
};

export default authorizeRoles;
