import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api/client";

import { saveUser } from "../hooks/useAuth";


function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");
    const [password, setPassword] = useState("");


    const handleLogin = async () => {

        try {

            const response = await api.post(
                `/auth/login?email=${email}&password=${password}`
            );

            if (response.data.user) {

                saveUser(response.data.user);

                navigate("/dashboard");

            } else {

                setMessage("Invalid User");

            }

        } catch (error) {

            setMessage("Login Failed");

        }
    };


    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f3f4f6",
            }}
        >

            <div
                style={{
                    backgroundColor: "white",
                    padding: "30px",
                    width: "350px",
                    borderRadius: "10px",
                    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "20px",
                    }}
                >
                    AIRMAN SKYNET
                </h1>

                <input
                    type="text"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px",
                    }}
                />
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px",
                    }}
                />

                <button
                    onClick={handleLogin}
                    style={{
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    Login
                </button>

                <p
                    style={{
                        marginTop: "15px",
                        color: "red",
                    }}
                >
                    {message}
                </p>

                <div
                    style={{
                        marginTop: "20px",
                        fontSize: "14px",
                    }}
                >

                    <p>Sample Emails:</p>

                    <p>admin@airman.com</p>

                    <p>dispatcher@airman.com</p>

                    <p>instructor@airman.com</p>

                </div>

            </div>

        </div>
    );
}

export default Login;