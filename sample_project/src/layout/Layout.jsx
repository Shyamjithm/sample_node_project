import { Outlet, Link } from "react-router";

function Layout() {
  return (
    <>
      <div id="header">
        <Link to="/home">Home</Link>

        <br />

        <Link to="/dashboard">Dashboard</Link>
      </div>

      <Outlet />
    </>
  );
}

export default Layout;