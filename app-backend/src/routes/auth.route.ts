import {
  getUser,
  userSignIn,
  userSignUp,
  validateUserData,
} from "@/controller/auth.controller.js";
import { verifyToken } from "@/middleware/auth.middleware.js";
import { Router } from "express";

const router = Router();

router.post("/sign-in", validateUserData, userSignIn);
router.post("/sign-up", validateUserData, userSignUp);

export default router;
