
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const [searchQuery, setSearchQuery] = useState("");

  const pageTitles = {
    "/": "Dashboard",
    "/subjects": "My Subjects",
    "/tasks": "My Tasks",
    "/subjects/add": "Add Subject",
    "/progress": "Progress",
    "/profile": "Profile",
  };

  const currentTitle = pageTitles[location.pathname] || "Study Flow";

  // Logout functionality
  const handleLogout = async () => {
    try {
      const response = await logout();

      if (response.success) {
        navigate("/login", { replace: true });
      }

    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  // Search functionality
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <nav className="navbar bg-white border-bottom px-4 py-3">
      <div className="container-fluid">

        <h5 className="fw-bold mb-0">
          {currentTitle}
        </h5>

        <div className="d-flex align-items-center gap-3">

          {/* Search */}
          <form className="d-flex" onSubmit={handleSearch}>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-search"></i>
              </span>

              <input
                type="search"
                className="form-control bg-light border-start-0"
                placeholder="Search subjects or tasks..."
                aria-label="Search subjects or tasks"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {/* Username */}
          <span className="fw-semibold text-nowrap">
            {user?.full_name || "Student"}
          </span>

          {/* Profile */}
          <Link to="/profile" className="btn btn-light rounded-circle">
            <i className="bi bi-person fs-5"></i>
          </Link>

          {/* Logout */}
          <button
            className="btn btn-outline-danger"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;