
import { useEffect } from "react";
import { useState } from "react";

import { getAuditLogs } from "../api/audit";

import { getUser } from "../hooks/useAuth";


function AuditLogsPage() {

    const user = getUser();

    const [logs, setLogs] = useState<any[]>([]);

    const [message, setMessage] = useState("");


    async function loadLogs() {

        try {

            const data = await getAuditLogs(
                user
            );

            setLogs(data);

        } catch (error) {

            setMessage(
                "Access Denied"
            );

        }
    }


    useEffect(() => {

        loadLogs();

    }, []);


    return (

        <div
            style={{
                padding: "30px",
            }}
        >

            <h1>
                Audit Logs
            </h1>

            <p
                style={{
                    color: "red",
                }}
            >
                {message}
            </p>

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

                        <th>Action</th>

                        <th>Entity</th>

                        <th>Entity ID</th>

                        <th>Old Value</th>

                        <th>New Value</th>

                    </tr>

                </thead>

                <tbody>

                    {logs.map((log) => (

                        <tr
                            key={log.id}
                            style={{
                                textAlign: "center",
                                borderBottom: "1px solid #ccc",
                            }}
                        >

                            <td>{log.id}</td>

                            <td>{log.action}</td>

                            <td>{log.entity_type}</td>

                            <td>{log.entity_id}</td>

                            <td>{log.old_value}</td>

                            <td>{log.new_value}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default AuditLogsPage;