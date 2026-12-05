import { type NextFunction, type Request, type Response } from "express";
import { getUserById, getUserByName } from "@/services/user.service";

interface UserQuery {
  name?: string; // Mark optional since users might omit it from the URL
}

export const getUserByNameController = async (
  req: Request<{}, {}, {}, UserQuery>,
  res: Response,
) => {
  try {
    const { name } = req.query;
    ifblock: if (name) {
      // const user = await getUserByName({ name });
      const user = await getUserByName({ name, excludeUser: req.user?._id });
      if (user.length <= 0) break ifblock;
      return res.status(200).json({ user });
    }
    return res.status(404).json({ error: "User not found" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

//TODO: error handler/ handle failure cases
export const getCurrentUserProfile = async (req: any, res: Response) => {
  // console.log("user id:", req.user);

  // TODO: // 1. Define your User structure, 2. Extend the standard Request , example => interface AuthenticatedRequest extends Request
  try {
    const { _id: id } = req.user;
    const user = await getUserById({ id });
    res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};
