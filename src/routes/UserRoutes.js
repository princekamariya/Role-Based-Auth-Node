import express from "express";
import verifyToken from "../middleware/AuthMiddleware.js";
import authorizeRoles from "../middleware/AccessMiddleware.js";
const UserRouter = express.Router();

UserRouter.get(
    "/user",
    verifyToken,
    authorizeRoles(["admin","user","manager"]),
    (req, res) => {
        return res.status(200).json({ data: "User can access this route" });
    }
);

UserRouter.get(
    "/manager",
    verifyToken,
    authorizeRoles(["admin","manager"]),
    (req, res) => {
        return res.status(200).json({ data: "Manager can access this route" });
    }
);

UserRouter.get("/admin", verifyToken, authorizeRoles(["admin"]), (req, res) => {
    return res.status(200).json({ data: "Admin can access this route" });
});

export default UserRouter;
