import express from "express";
import {
  register,
  login,
  profile,
  logout,
} from "../controller/auth.controller.js";
import isAuthenticated from "../../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", isAuthenticated, profile);
router.post("/logout", isAuthenticated, logout);

export default router;
