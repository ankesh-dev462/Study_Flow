
import { useEffect, useState } from "react";
import progressData from "../services/progressService";

import { Doughnut, Bar } from "react-chartjs-2";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
} from "chart.js";

import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    ChartDataLabels
);

function Progress() {

    // Store API data
    const [stats, setStats] = useState(null);
    const [subjectProgress, setSubjectProgress] = useState([]);
    const [weeklyProgress, setWeeklyProgress] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch progress data from backend
    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const response = await progressData();

                if (response.success) {
                    setStats(response.progress);
                    setSubjectProgress(response.subjectProgress);

                    // Support either response property name
                    setWeeklyProgress(
                        response.weeklyProgress || response.weeklyResult
                    );
                } else {
                    setError("Unable to fetch progress data");
                }
            }
            catch (error) {
                console.error("Progress Error:", error);
                setError("Failed to fetch progress data");
            }
            finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, []);

    // Loading state
    if (loading) {
        return (
            <div className="text-center p-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading progress...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }

    // Overall completion percentage
    const totalTasks = Number(stats?.total_tasks || 0);
    const completedTasks = Number(stats?.completed_tasks || 0);

    const completionPercentage = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    // Doughnut chart data
    const doughnutData = {
        labels: ["Completed", "Pending", "In Progress"],
        datasets: [
            {
                data: [
                    Number(stats?.completed_tasks || 0),
                    Number(stats?.pending_tasks || 0),
                    Number(stats?.in_progress_tasks || 0)
                ],
                backgroundColor: ["#198754", "#ffc107", "#0d6efd"],
                borderWidth: 2,
                hoverOffset: 8
            }
        ]
    };

    // Doughnut chart options
    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom"
            },
            datalabels: {
                color: "#ffffff",
                font: {
                    weight: "bold",
                    size: 14
                },
                formatter: (value) => value
            }
        }
    };

    // Weekly bar chart data
    const weeklyData = {
        labels: weeklyProgress.map((item) => item.day),
        datasets: [
            {
                label: "Completed Tasks",
                data: weeklyProgress.map(
                    (item) => Number(item.completed)
                ),
                backgroundColor: "#0d6efd",
                borderRadius:6
            }
        ]
    };

    // Weekly chart options
    const weeklyOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            datalabels: {
                color: "#333",
                anchor: "end",
                align: "top",
                font: {
                    weight: "bold"
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    };

    return (
        <div className="container-fluid">

            {/* Page Heading */}
            <div className="mb-4">
                <h3 className="fw-bold">My Progress</h3>
                <p className="text-muted mb-0">
                    Track your learning performance and study progress.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="row g-3 mb-4">
                {[
                    {
                        title: "Total Tasks",
                        value: stats.total_tasks,
                        icon: "bi-list-task",
                        color: "primary"
                    },
                    {
                        title: "Completed",
                        value: stats.completed_tasks,
                        icon: "bi-check-circle",
                        color: "success"
                    },
                    {
                        title: "Pending",
                        value: stats.pending_tasks,
                        icon: "bi-hourglass-split",
                        color: "warning"
                    },
                    {
                        title: "In Progress",
                        value: stats.in_progress_tasks,
                        icon: "bi-arrow-repeat",
                        color: "info"
                    }
                ].map((item) => (
                    <div className="col-sm-6 col-xl-3" key={item.title}>
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        {item.title}
                                    </p>
                                    <h3 className="fw-bold mb-0">
                                        {item.value}
                                    </h3>
                                </div>

                                <div className={`bg-${item.color}-subtle text-${item.color} p-3 rounded-3`}>
                                    <i className={`bi ${item.icon} fs-3`}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Overall Completion */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                            <h5 className="fw-bold mb-1">
                                Overall Completion
                            </h5>
                            <p className="text-muted mb-0">
                                Your total task completion rate
                            </p>
                        </div>

                        <h3 className="text-primary fw-bold mb-0">
                            {completionPercentage}%
                        </h3>
                    </div>

                    <div className="progress" style={{ height: "12px" }}>
                        <div
                            className="progress-bar"
                            role="progressbar"
                            style={{ width: `${completionPercentage}%` }}
                            aria-valuenow={completionPercentage}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        ></div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="row g-4 mb-4">

                {/* Doughnut Chart */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">
                                Task Status Overview
                            </h5>

                            <div style={{ height: "280px" }}>
                                <Doughnut
                                    data={doughnutData}
                                    options={doughnutOptions}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Chart */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">
                                Weekly Progress
                            </h5>

                            <div style={{ height: "280px" }}>
                                <Bar
                                    data={weeklyData}
                                    options={weeklyOptions}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subject-wise Progress */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <h5 className="fw-bold mb-4">
                        Subject-wise Progress
                    </h5>

                    {subjectProgress.map((subject) => {

                        const total = Number(subject.total);
                        const completed = Number(subject.completed);

                        const percentage = total > 0
                            ? Math.round((completed / total) * 100)
                            : 0;

                        return (
                            <div className="mb-4" key={subject.subject_name}>

                                <div className="d-flex justify-content-between mb-2">
                                    <span className="fw-semibold">
                                        {subject.subject_name}
                                    </span>

                                    <span className="text-muted">
                                        {completed}/{total} tasks ({percentage}%)
                                    </span>
                                </div>

                                <div className="progress" style={{ height: "9px" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: `${percentage}%` }}
                                        aria-valuenow={percentage}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                    ></div>
                                </div>

                            </div>
                        );
                    })}

                    {subjectProgress.length === 0 && (
                        <p className="text-muted mb-0">
                            No subject data available.
                        </p>
                    )}
                </div>
            </div>

        </div>
    );
}

export default Progress;
