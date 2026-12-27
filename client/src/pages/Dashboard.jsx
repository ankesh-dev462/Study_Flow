import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";
import ProgressChart from "../components/ProgressChart";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
function DashBoard() {
    const {user}=useContext(AuthContext);
    const [stats,setStats]=useState({
        total_subjects:0,
        total_tasks:0,
        completed_tasks:0,
        pending_tasks:0,
        upcoming_tasks:0,
        in_progress_tasks:0,
    });
    const [loading, setLoading]=useState(true);
    const [error, setError]=useState("");

    //Fetch dashboard statistics
    const fetchDashboardStats=async()=>{
        try{
            setLoading(true);
            setError("");
            const response=await getDashboardStats();

            if(response.success){
                setStats(response.stats);
            }
        }
        catch(error){
            console.error("Dashboard Error:", error);
            setError("Unable to load dashboard statistics.");
        } finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchDashboardStats();
    }, []);

    const completionPercentage=Number(stats.total_tasks)>0?Math.round((Number(stats.completed_tasks)/Number(stats.total_tasks))*100):0;

    const dashboardCards=[
        {
            title:"Total Subjects",
            value:stats.total_subjects,
            icon:"bi-book",
            color:"primary"
        },
        {
            title:"Total Tasks",
            value:stats.total_tasks,
            icon:"bi-list-task",
            color:"info"
        },

        {
            title:"Completed Tasks",
            value:stats.completed_tasks,
            icon: "bi-check-circle",
            color:"success"
        },
        {
            title:"Pending Tasks", 
            value:stats.pending_tasks,
            icon:"bi-hourglass-split",
            color:"warning"
        },
        {
            title:"Upcoming Tasks",
            value:stats.upcoming_tasks,
            icon:"bi-calendar-event",
            color:"danger"
        }
    ]

    if(loading){
         return (
        <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2 text-muted">Loading dashboard...</p>
        </div>
    );
    }
    if(error){
        return (
            <div className="alert alert-danger">
                {error}
                <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchDashboardStats}>Retry</button>
            </div>
        )
    }

    return(
        <div className="container-fluid">
            {/* welcome section */}
            <div className="mb-4">
            <h3 className="fw-bold">Welcome Back, {user?.full_name || "Student"}!</h3>
            <p className="text-muted">
                Here's an overview of your study progress.
            </p>
            </div>
            {/* Staticstics cards */}
            <div className="row g-4">
                {dashboardCards.map((card)=>(
                    <div className="col-sm-6 col-xl-4" key={card.title}>
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex align-items-center justify-content-between">
                                <div>
                                    <p className="text-muted mb-2">
                                        {card.title}
                                    </p>
                                    <h3 className="fw-bold mb-0">
                                        {card.value}
                                    </h3>
                                </div>
                                <div className={`bg-${card.color}-subtle text-${card.color} rounded-3 p-3`}>
                                    <i className={`bi ${card.icon} fs-3`}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Overall Progress */}
           
{/* Overall Progress */}
<div className="card border-0 shadow-sm mt-4">
    <div className="card-body p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
                <h5 className="fw-bold mb-1">
                    Overall Study Progress
                </h5>

                <p className="text-muted mb-0">
                    Completed tasks out of total tasks
                </p>
            </div>

            <h4 className="fw-bold text-primary mb-0">
                {completionPercentage}%
            </h4>
        </div>

        <div className="progress" style={{ height: "12px" }}>
            <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${completionPercentage}%` }}
                aria-valuenow={completionPercentage}
                aria-valuemax="100"
                aria-valuemin="0"
            ></div>
        </div>

    </div>
</div>

{/* Task Status Graph */}
<div className="card border-0 shadow-sm mt-4">
    <div className="card-body p-4">

        <h5 className="fw-bold mb-3">
            Task Status Overview
        </h5>

        <ProgressChart
            completed={Number(stats.completed_tasks)}
            pending={Number(stats.pending_tasks)}
            inProgress={Number(stats.in_progress_tasks)}
        />

    </div>
</div>


        </div>
    )
   
}

export default DashBoard;