import {Outlet} from "react-router-dom";
import Sidebar from "../src/components/Sidebar.jsx";
import Navbar from "../src/components/Navbar.jsx";

function MainLayout() {
    return (
        <div className="d-flex vh-100 overflow-hidden">
            <Sidebar/>
            <div className="flex-grow-1 d-flex flex-column overflow-hidden">
                <Navbar/>
                <main className="container-fluid p-4 flex-grow-1 overflow-y-auto">
                    <Outlet/>
                </main>
            </div>
        </div>

    );
}

export default MainLayout;