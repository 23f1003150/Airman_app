import api from "./client";


export async function getAuditLogs(
    user: any
) {

    const response = await api.get(
        "/audit-logs/",
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );

    return response.data;
}