import express from "express";
import {
  signup,
  login,
  logout,
  getUsers,
  updateUser,
} from "../controllers/auth.js";
import { authenticate } from "../middlewares/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/users", authenticate, getUsers);
router.post("/update-user", authenticate, updateUser);

export default router;
