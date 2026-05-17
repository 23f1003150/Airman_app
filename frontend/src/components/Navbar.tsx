import { Link } from "react-router-dom";

import { getUser, logout } from "../hooks/useAuth";


function Navbar() {

  const user = getUser();

  return (

    <div className="bg-gray-900 text-white p-4 flex justify-between">

      <div className="flex gap-4">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/sorties">
          Sorties
        </Link>

        <Link to="/aircraft">
          Aircraft
        </Link>

        <Link to="/training">
          Training
        </Link>

        <Link to="/audit-logs">
          Audit Logs
        </Link>

      </div>

      <div className="flex gap-4">

        <span>
          {user?.role}
        </span>

        <button
          onClick={() => {
            logout();
            window.location.href = "/";
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;