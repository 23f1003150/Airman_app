import { useEffect } from "react";
import { useState } from "react";

import {
    getAircraft,
    groundAircraft,
    readyAircraft,
    createAircraft
} from "../api/aircraft";

import { getUser } from "../hooks/useAuth";
import StatusBadge from "../components/StatusBadge";


function AircraftPage() {

    const user = getUser();

    const [aircraft, setAircraft] = useState<any[]>([]);

    const [registration, setRegistration] =
        useState("");

    const [aircraftType, setAircraftType] =
        useState("");

    const [tboHours, setTboHours] =
        useState("");


    async function loadAircraft() {

        try {

            const data = await getAircraft();

            setAircraft(data);

        } catch (error) {

            console.log(error);

        }
    }


    useEffect(() => {

        loadAircraft();

    }, []);


    async function handleGround(id: number) {

        await groundAircraft(id, user);

        loadAircraft();
    }


    async function handleReady(id: number) {

        await readyAircraft(id, user);

        loadAircraft();
    }

    async function handleCreateAircraft() {

        try {

            await createAircraft(

                {
                    registration: registration,
                    aircraft_type: aircraftType,
                    status: "READY",
                    tbo_remaining_hours:
                        Number(tboHours)
                },

                user

            );

            setRegistration("");

            setAircraftType("");

            setTboHours("");

            loadAircraft();

        } catch (error) {

            console.log(error);

        }
    }




    return (

        <div
            style={{
                padding: "30px",
            }}
        >

            <h1>
                Aircraft Operations
            </h1>

            <div
                style={{
                    marginTop: "20px",
                    marginBottom: "20px",
                }}
            >

                <input
                    type="text"
                    placeholder="Registration"
                    value={registration}
                    onChange={(e) =>
                        setRegistration(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <input
                    type="text"
                    placeholder="Aircraft Type"
                    value={aircraftType}
                    onChange={(e) =>
                        setAircraftType(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <input
                    type="number"
                    placeholder="TBO Hours"
                    value={tboHours}
                    onChange={(e) =>
                        setTboHours(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <button
                    onClick={handleCreateAircraft}
                    style={{
                        padding: "10px",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    Add Aircraft
                </button>

            </div>

            <table
                style={{
                    width: "100%",
                    marginTop: "20px",
                    borderCollapse: "collapse",
                }}
            >

                <thead>

                    <tr
                        style={{
                            backgroundColor: "#ddd"
                        }}
                    >

                        <th>ID</th>

                        <th>Registration</th>

                        <th>Aircraft Type</th>

                        <th>Status</th>

                        <th>TBO Remaining</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {aircraft.map((item) => (

                        <tr
                            key={item.id}
                            style={{
                                textAlign: "center",
                                borderBottom: "1px solid #ccc",
                            }}
                        >

                            <td>{item.id}</td>

                            <td>{item.registration}</td>

                            <td>{item.aircraft_type}</td>


                            <td>
                                <StatusBadge status={item.status} />
                            </td>

                            <td>{item.tbo_remaining_hours}</td>

                            <td>

                                {item.status !== "GROUNDED" && (
                                    <button
                                        onClick={() => handleGround(item.id)}
                                    >
                                        Ground
                                    </button>
                                )}

                                {item.status === "GROUNDED" && (
                                    <button
                                        onClick={() => handleReady(item.id)}
                                    >
                                        Mark Ready
                                    </button>
                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default AircraftPage;