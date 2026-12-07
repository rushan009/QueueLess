import { Router } from "express";
import {
    createCustomer,
    createUser,
    login,
    logout,
} from "../controllers/auth.controller.js";

const authRouter = Router();

// Organization staff registration and shared authentication.
authRouter.post("/register", createUser);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

// Customer registration remains separate.
authRouter.post("/customer/register", createCustomer);

export default authRouter;