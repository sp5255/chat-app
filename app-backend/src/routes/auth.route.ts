import {
  userSignIn,
  userSignUp,
  validateUserData
} from "@/controller/auth.controller.js";
import { Router } from "express";

const router = Router();

router.post("/sign-in", validateUserData, userSignIn);
router.post("/sign-up", validateUserData, userSignUp);

export default router;
