import { useState } from "react";

import {
    getTrainingProgress,
    approveTraining,
    submitTraining
} from "../api/training";

import { getUser } from "../hooks/useAuth";

import StatusBadge from "../components/StatusBadge";


function TrainingPage() {

    const user = getUser();

    const [sortieId, setSortieId] = useState("");

    const [training, setTraining] = useState<any>(null);

    const [message, setMessage] = useState("");

    const [maneuverScore, setManeuverScore] =
        useState("");

    const [communicationScore,
        setCommunicationScore] = useState("");

    const [situationalScore,
        setSituationalScore] = useState("");

    const [remarks, setRemarks] =
        useState("");


    async function loadTraining() {

        try {

            const data =
                await getTrainingProgress(
                    Number(sortieId)
                );

            setTraining(data);

            setMessage("");

        } catch (error) {

            setTraining(null);

            setMessage(
                "Training record not found"
            );
        }
    }


    async function handleSubmitTraining() {

        try {

            await submitTraining(

                {
                    sortie_id: Number(sortieId),

                    maneuver_score:
                        Number(maneuverScore),

                    communication_score:
                        Number(communicationScore),

                    situational_awareness_score:
                        Number(situationalScore),

                    remarks: remarks
                },

                user

            );

            setMessage(
                "Training Submitted Successfully"
            );

            loadTraining();

        } catch (error) {

            setMessage(
                "Training Submission Failed"
            );

        }
    }


    async function handleApprove() {

        try {

            await approveTraining(
                training.id,
                user
            );

            setMessage(
                "Training Approved Successfully"
            );

            loadTraining();

        } catch (error) {

            setMessage(
                "Approval Failed"
            );
        }
    }


    return (

        <div
            style={{
                padding: "30px",
            }}
        >

            <h1>
                Training Management
            </h1>

            {/* Search */}

            <div
                style={{
                    marginTop: "20px",
                }}
            >

                <input
                    type="number"
                    placeholder="Enter Sortie ID"
                    value={sortieId}
                    onChange={(e) =>
                        setSortieId(e.target.value)
                    }
                    style={{
                        padding: "10px",
                        marginRight: "10px",
                    }}
                />

                <button
                    onClick={loadTraining}
                    style={{
                        padding: "10px",
                    }}
                >
                    Load Training
                </button>

            </div>

            {/* Instructor Form */}

            {user?.role === "INSTRUCTOR" && (

                <div
                    style={{
                        marginTop: "30px",
                        border: "1px solid #ccc",
                        padding: "20px",
                    }}
                >

                    <h2>
                        Submit Training
                    </h2>

                    <input
                        type="number"
                        placeholder="Maneuver Score"
                        value={maneuverScore}
                        onChange={(e) =>
                            setManeuverScore(
                                e.target.value
                            )
                        }
                        style={{
                            padding: "10px",
                            marginTop: "10px",
                            display: "block",
                        }}
                    />

                    <input
                        type="number"
                        placeholder="Communication Score"
                        value={communicationScore}
                        onChange={(e) =>
                            setCommunicationScore(
                                e.target.value
                            )
                        }
                        style={{
                            padding: "10px",
                            marginTop: "10px",
                            display: "block",
                        }}
                    />

                    <input
                        type="number"
                        placeholder="Situational Awareness"
                        value={situationalScore}
                        onChange={(e) =>
                            setSituationalScore(
                                e.target.value
                            )
                        }
                        style={{
                            padding: "10px",
                            marginTop: "10px",
                            display: "block",
                        }}
                    />

                    <textarea
                        placeholder="Remarks"
                        value={remarks}
                        onChange={(e) =>
                            setRemarks(e.target.value)
                        }
                        style={{
                            marginTop: "10px",
                            width: "300px",
                            height: "80px",
                            display: "block",
                        }}
                    />

                    <button
                        onClick={handleSubmitTraining}
                        style={{
                            marginTop: "15px",
                            padding: "10px",
                            backgroundColor: "#2563eb",
                            color: "white",
                            border: "none",
                        }}
                    >
                        Submit Training
                    </button>

                </div>

            )}

            <p
                style={{
                    marginTop: "20px",
                    color: "red",
                }}
            >
                {message}
            </p>

            {/* Training Record */}

            {training && (

                <div
                    style={{
                        marginTop: "30px",
                        border: "1px solid #ccc",
                        padding: "20px",
                    }}
                >

                    <h2>
                        Training Record
                    </h2>

                    <p>
                        Lesson/name:
                        {" "}
                        {training.lesson_type}
                    </p>

                    <p>
                        Maneuver Score:
                        {" "}
                        {training.maneuver_score}
                    </p>

                    <p>
                        Communication Score:
                        {" "}
                        {training.communication_score}
                    </p>

                    <p>
                        Situational Awareness:
                        {" "}
                        {training.situational_awareness_score}
                    </p>

                    <p>
                        Remarks:
                        {" "}
                        {training.remarks}
                    </p>

                    <p>
                        Status:
                        {" "}
                        <StatusBadge
                            status={training.status}
                        />
                    </p>

                    {training.status !== "APPROVED"
                        && user?.role === "CFI" && (

                            <button
                                onClick={handleApprove}
                                style={{
                                    marginTop: "20px",
                                    padding: "10px",
                                    backgroundColor: "#16a34a",
                                    color: "white",
                                    border: "none",
                                }}
                            >
                                Approve Training
                            </button>

                        )}

                </div>

            )}

        </div>
    );
}

export default TrainingPage;