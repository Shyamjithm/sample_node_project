import { Link, useNavigate, Outlet } from "react-router";
import "./layout.css";

function Layout() {

    const navigate = useNavigate();

    function handleLogout()
    {
        navigate("/");
    }

    return (
        <>
            <div id="header">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/profile">Profile</Link>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            <Outlet />
        </>
    );
}

export default Layout;