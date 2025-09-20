import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith("Bearer")) {
        const token = authHeader.split(" ")[1];

        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = decoded;
                next();
            } catch (error) {
                return res.status(400).json({ message: "Token is not valid" });
            }
        } else {
            return res.status(500).json({ message: "Token is not valid" });
        }
    } else {
        return res.status(500).json({ message: "Provide Token Please" });
    }
};

export default verifyToken;
