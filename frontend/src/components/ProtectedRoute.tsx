import { Navigate } from "react-router-dom";

import { getUser } from "../hooks/useAuth";


type Props = {
    children: any;
};


function ProtectedRoute({
    children
}: Props) {

    const user = getUser();

    if (!user) {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;