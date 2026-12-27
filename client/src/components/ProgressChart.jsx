import {Doughnut} from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import{
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    plugins,
    Colors
} from "chart.js"

ChartJS.register(
    ArcElement, Tooltip, Legend,ChartDataLabels
);

function ProgressChart({completed, pending, inProgress}){
    const totalTasks=completed+pending+inProgress;

    const chartData={
        labels:[
            "Completed", 
            "Pending",
            "In Progress"
        ],
        datasets:[
            {
                data:[completed, pending, inProgress], backgroundColor:[
                    "#198754",
                    "#ffc107",
                    "#0d6efd"
                ],
                borderWidth:2, 
                hoverOffset:8
            }
        ]
    }


const chartOptions={
    responsive:true,
    maintainAspectRatio:false,
    plugins:{
        legend:{
            position:"bottom"
        },
        datalabels:{
            Color:"#ffffff",
            font:{
                weight:"bold",
                size:16
            },
            formatter:(value)=>value
        }
    }
};

if(totalTasks===0){
    return(
        <div className="text-center py-5">
            <p className="text-muted mb-0">
                No task data available for the graph.
            </p>
        </div>
    )
}

return (
    <div style={{height:"300px"}}>
        <Doughnut data={chartData} options={chartOptions}/>
    </div>
)
}

export default ProgressChart;