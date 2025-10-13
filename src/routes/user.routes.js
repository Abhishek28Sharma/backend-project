import { Router } from "express";
import { registerUser } from "../controllers/user.controllers.js";
import { storage } from "../middlewares/multer.middleware.js";

const router = Router();

router.route("/register").post(
  storage.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  registerUser
);

export default router;
