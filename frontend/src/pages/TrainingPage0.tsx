import { useState } from "react";

import {
    getTrainingProgress,
    approveTraining
} from "../api/training";

import { getUser } from "../hooks/useAuth";
import StatusBadge from "../components/StatusBadge";


function TrainingPage() {

    const user = getUser();

    const [sortieId, setSortieId] = useState("");

    const [training, setTraining] = useState<any>(null);

    const [message, setMessage] = useState("");


    async function loadTraining() {

        try {

            const data = await getTrainingProgress(
                Number(sortieId)
            );

            setTraining(data);

            setMessage("");

        } catch (error) {

            setTraining(null);

            setMessage("Training record not found");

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

            <div
                style={{
                    marginTop: "20px",
                }}
            >

                <input
                    type="number"
                    placeholder="Enter Sortie ID"
                    value={sortieId}
                    onChange={(e) => setSortieId(e.target.value)}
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

            <p
                style={{
                    marginTop: "20px",
                    color: "red",
                }}
            >
                {message}
            </p>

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
                        Lesson: {training.lesson_type}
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
                        {training.status}
                        <StatusBadge status={training.status} />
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
                                    cursor: "pointer",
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