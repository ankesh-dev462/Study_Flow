
const cors=require("cors");
const express=require("express");
const app=express();
const cookieParser=require("cookie-parser");
require("dotenv").config();
const healthRoutes=require("./routes/healthRoutes");
const subjectRoutes=require("./routes/subjectRoutes");
const taskRoutes=require("./routes/taskRoutes");
const dashboardRoute=require("./routes/dashboardRoutes");
const progressRoute=require("./routes/progressRoutes");
const authRoute=require("./routes/authRoutes");
//frontend isi per run ho rha hai
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}));

app.use(express.json());
app.use(cookieParser());
//register API routes
app.use("/api", healthRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/progress",progressRoute);
app.use("/api/auth",authRoute);
const port=8080;
app.listen(port, ()=>{
    console.log("app is listening");
})