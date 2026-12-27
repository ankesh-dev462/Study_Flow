const express=require("express");
const router=express.Router();
const {checkHealth}=require("../controllers/healthController");

//get health check API
router.get("/health", checkHealth);
module.exports=router;