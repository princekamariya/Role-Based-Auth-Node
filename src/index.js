import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/config.js";
import AuthRoute from "./routes/AuthRoutes.js";
import UserRouter from "./routes/UserRoutes.js";

dotenv.config();
connectDB();
const app = express();
app.use(express.json());
app.use("/api/auth", AuthRoute);
app.use("/api/users", UserRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server started on ${process.env.PORT}`);
});
