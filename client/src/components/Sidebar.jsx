
import { NavLink } from "react-router-dom";
    function Sidebar(){
         const navLinks = [
    { name: "Dashboard", path: "/", icon: "bi bi-grid" },
    { name: "My Subjects", path: "/subjects", icon: "bi bi-book" },
    { name: "My Tasks", path: "/tasks", icon: "bi bi-list-check" },
    { name: "Add Subject", path: "/subjects/add", icon: "bi bi-plus-circle" },
    { name: "Progress", path: "/progress", icon: "bi bi-graph-up" },
    { name: "Profile", path: "/profile", icon: "bi bi-person" },

  ];
  return(
    <aside className="bg-light border-end min-vh-100 p-3" style={{width:"250px"}}>
        <nav className="nav flex-column gap-2">
            {navLinks.map((link)=>(
                <NavLink key={link.path} to={link.path} end={link.path==="/"} className={({isActive})=>`nav-link rounded d-flex align-items-center gap-2 ${
                    isActive? "active bg-primary text-white":"text-dark"}`}><i className="{link.icon}"></i>{link.name}</NavLink> 
            ))}
        </nav>
    </aside>
  )
    }

export default Sidebar;