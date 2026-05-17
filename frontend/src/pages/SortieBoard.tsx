import { useEffect, useState } from "react";

import StatusBadge from "../components/StatusBadge";

import {
    getSorties,
    releaseSortie,
    markAirborne,
    markLanded,
    createSortie
} from "../api/sorties";

import { getUser } from "../hooks/useAuth";


function SortieBoard() {

    const user = getUser();

    const [sorties, setSorties] = useState<any[]>([]);

    const [sortieNumber, setSortieNumber] = useState("");

    const [lessonType, setLessonType] = useState("");

    const [loading, setLoading] = useState(false);


    async function loadSorties() {

        try {

            setLoading(true);

            const data = await getSorties();

            setSorties(data);

            setLoading(false);

        } catch (error) {

            console.log(error);

            setLoading(false);

        }
    }


    useEffect(() => {

        loadSorties();

    }, []);


    async function handleCreateSortie() {

        try {

            await createSortie(

                {
                    sortie_number: sortieNumber,
                    cadet_id: 5,
                    instructor_id: 3,
                    aircraft_id: 1,
                    lesson_type: lessonType,
                    scheduled_start: "2026-05-17T10:00:00",
                    scheduled_end: "2026-05-17T12:00:00"
                },

                user

            );

            setSortieNumber("");

            setLessonType("");

            loadSorties();

        } catch (error) {

            console.log(error);

        }
    }


    async function handleRelease(id: number) {

        await releaseSortie(id, user);

        loadSorties();
    }


    async function handleAirborne(id: number) {

        await markAirborne(id, user);

        loadSorties();
    }


    async function handleLanded(id: number) {

        await markLanded(id, user);

        loadSorties();
    }


    return (

        <div
            style={{
                padding: "30px",
            }}
        >

            <h1>
                Sortie Operations Board
            </h1>

            {/* Create Sortie Form */}

            <div
                style={{
                    marginTop: "20px",
                    marginBottom: "20px",
                }}
            >

                <input
                    type="text"
                    placeholder="Sortie Number"
                    value={sortieNumber}
                    onChange={(e) =>
                        setSortieNumber(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <input
                    type="text"
                    placeholder="Lesson Type"
                    value={lessonType}
                    onChange={(e) =>
                        setLessonType(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <button
                    onClick={handleCreateSortie}
                    style={{
                        padding: "10px",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                    }}
                >
                    Create Sortie
                </button>

            </div>

            {loading && (
                <p>Loading sorties...</p>
            )}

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

                        <th>Sortie Number</th>

                        <th>Status</th>

                        <th>Lesson Type</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {sorties.length === 0 && (

                        <tr>

                            <td colSpan={5}>
                                No sorties available
                            </td>

                        </tr>

                    )}

                    {sorties.map((sortie) => (

                        <tr
                            key={sortie.id}
                            style={{
                                textAlign: "center",
                                borderBottom: "1px solid #ccc",
                            }}
                        >

                            <td>{sortie.id}</td>

                            <td>{sortie.sortie_number}</td>

                            <td>
                                <StatusBadge status={sortie.status} />
                            </td>

                            <td>{sortie.lesson_type}</td>

                            <td>

                                {sortie.status === "SCHEDULED" && (
                                    <button
                                        onClick={() =>
                                            handleRelease(sortie.id)
                                        }
                                    >
                                        Release
                                    </button>
                                )}

                                {sortie.status === "RELEASED" && (
                                    <button
                                        onClick={() =>
                                            handleAirborne(sortie.id)
                                        }
                                    >
                                        Airborne
                                    </button>
                                )}

                                {sortie.status === "AIRBORNE" && (
                                    <button
                                        onClick={() =>
                                            handleLanded(sortie.id)
                                        }
                                    >
                                        Landed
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

export default SortieBoard;