import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SortieBoard from "./pages/SortieBoard";
import AircraftPage from "./pages/AircraftPage";
import TrainingPage from "./pages/TrainingPage";
import AuditLogsPage from "./pages/AuditLogsPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />


                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/sorties"
                    element={<SortieBoard />}
                />
                <Route
                    path="/aircraft"
                    element={<AircraftPage />}
                />
                <Route
                    path="/training"
                    element={<TrainingPage />}
                />
                <Route
                    path="/audit-logs"
                    element={<AuditLogsPage />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;