import { useEffect } from "react";
import { useState } from "react";
import StatusBadge from "../components/StatusBadge";

import {
    getSorties,
    releaseSortie,
    markAirborne,
    markLanded
} from "../api/sorties";

import { getUser } from "../hooks/useAuth";


function SortieBoard() {


    const user = getUser();

    const [sorties, setSorties] = useState<any[]>([]);




    async function loadSorties() {

        try {


            const data = await getSorties();

            setSorties(data);


        } catch (error) {

            console.log(error);


        }
    }


    useEffect(() => {

        loadSorties();

    }, []);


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

                        <th>Lesson</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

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
                                        onClick={() => handleRelease(sortie.id)}
                                    >
                                        Release
                                    </button>
                                )}

                                {sortie.status === "RELEASED" && (
                                    <button
                                        onClick={() => handleAirborne(sortie.id)}
                                    >
                                        Airborne
                                    </button>
                                )}

                                {sortie.status === "AIRBORNE" && (
                                    <button
                                        onClick={() => handleLanded(sortie.id)}
                                    >
                                        Landed
                                    </button>
                                )}

                            </td>

                        </tr>

                    ))}



                    {sorties.length === 0 && (

                        <tr>

                            <td colSpan={5}>
                                No sorties available
                            </td>

                        </tr>

                    )}
                </tbody>
            </table>

        </div>
    );
}

export default SortieBoard;