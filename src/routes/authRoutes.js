import express from "express";
import {register,login,getMe,} from "../controllers/authController.js";
import { registerValidation, loginValidation,} from "../middleware/validation.js";

import auth from "../middleware/auth.js";
const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.get("/me", auth, getMe);

export default router;