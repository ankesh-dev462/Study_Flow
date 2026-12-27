const {registerUser, loginUser, logoutUser, getMe}=require("../controllers/authController");
const express=require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { googleLogin } = require("../controllers/googleAuthController");
const router=express.Router();
router.post("/register",registerUser);
router.post("/login", loginUser);
router.post("/logout",logoutUser);
router.post("/google",googleLogin)
router.get("/me", authMiddleware, getMe);
module.exports=router;