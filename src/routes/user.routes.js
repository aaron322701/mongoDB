import { Router } from "express";
const router = Router();
import { registerUser,loginUser,logoutuser } from "../controllers/user.controller.js";
router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/logout").post(logoutuser)
export default router;