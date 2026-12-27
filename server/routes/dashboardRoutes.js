const express=require("express");
const router=express.Router()
const authMiddleware = require("../middleware/authMiddleware");
const {getDashBoardStats}=require("../controllers/dashboardController");

router.get("/",authMiddleware,getDashBoardStats);
module.exports=router;