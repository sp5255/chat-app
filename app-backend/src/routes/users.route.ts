import {
  getCurrentUserProfile,
  getUserByNameController,
} from "@/controller/user.controller";
import { Router } from "express";

const userRoutes = Router();

userRoutes.get("/profile", getCurrentUserProfile);
userRoutes.get("/", getUserByNameController);

export default userRoutes;
