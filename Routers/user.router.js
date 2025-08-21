import express from "express";
import { Resetpassword, forgetPassword, getuser, getuserinfo, loginUser,  registerUser } from "../Controllers/user.controller.js";
import { authMiddleware } from "../middleware/authmiddleware.js";
const router = express.Router();

router.post("/register", registerUser);//http://localhost:3000/api/user/register
router.post("/login", loginUser);//http://localhost:3000/api/user/login
router.get("/get", getuser);//http://localhost:3000/api/user/get
router.get("/users", authMiddleware, getuserinfo);//http://localhost:3000/api/user/users
router.post("/forgetpassword", forgetPassword);//http://localhost:3000/api/user/forgetpassword
router.post("/reset-password/:token", Resetpassword);//http://localhost:3000/api/user/reset-password/:token


 export default router;
