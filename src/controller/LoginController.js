import jwt from "jsonwebtoken";
import User from "../models/Users.js";
import bcrypt from "bcryptjs";

const register = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        console.log("Hell");
        console.log(password);

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log(hashedPassword);

        await User.create({
            username: username,
            password: hashedPassword,
            role: role,
        });

        return res.status(200).json({ message: "User created successfully" });
    } catch (error) {
        console.log(error);
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({
            username: username,
        });

        if (!user) {
            return res.status(500).json({ error: "username not found" });
        }

        const compare = bcrypt.compare(password, user.password);
        if (!compare) {
            return res.status(500).json({ error: "invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET
        );

        return res.status(200).json({ data: token });
    } catch (err) {
        console.log(err);
    }
};

export { register, login };
