import { getUser } from "../hooks/useAuth";


function Dashboard() {

    const user = getUser();

    return (

        <div
            style={{
                padding: "40px",
            }}
        >
            <h1>
                AIRMAN SKYNET OPERATIONS CENTER
            </h1>

            <p>
                Aircraft Dispatch & Training Management System
            </p>

            <h2>
                Welcome {user?.full_name}
            </h2>

            <p>
                Role: {user?.role}
            </p>
            <button
                onClick={() => {
                    window.location.href = "/sorties";
                }}
                style={{
                    marginTop: "20px",
                    padding: "10px",
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Open Sortie Board
            </button>

            <button
                onClick={() => {
                    window.location.href = "/aircraft";
                }}
                style={{
                    marginTop: "20px",
                    marginLeft: "10px",
                    padding: "10px",
                    backgroundColor: "#16a34a",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Aircraft Operations
            </button>
            <button
                onClick={() => {
                    window.location.href = "/training";
                }}
                style={{
                    marginTop: "20px",
                    marginLeft: "10px",
                    padding: "10px",
                    backgroundColor: "#9333ea",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Training Management
            </button>

            <button
                onClick={() => {
                    window.location.href = "/audit-logs";
                }}
                style={{
                    marginTop: "20px",
                    marginLeft: "10px",
                    padding: "10px",
                    backgroundColor: "#0f172a",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Audit Logs
            </button>

            <button
                onClick={() => {

                    localStorage.removeItem(
                        "airman_user"
                    );

                    window.location.href = "/";

                }}
                style={{
                    marginTop: "20px",
                    marginLeft: "10px",
                    padding: "10px",
                    backgroundColor: "#dc2626",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Logout
            </button>

        </div>
    );
}

export default Dashboard;