import { Router } from "express";
import { renderLoginPage } from "../controllers/loginController.js";

export const loginRouter = Router();

loginRouter.get("/", renderLoginPage);