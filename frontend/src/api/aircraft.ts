import api from "./client";


export async function getAircraft() {

    const response = await api.get(
        "/aircraft/"
    );

    return response.data;
}


export async function groundAircraft(
    aircraftId: number,
    user: any
) {

    return api.patch(
        `/aircraft/${aircraftId}/ground`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}


export async function readyAircraft(
    aircraftId: number,
    user: any
) {

    return api.patch(
        `/aircraft/${aircraftId}/ready`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}

export async function createAircraft(
    aircraftData: any,
    user: any
) {

    return api.post(
        "/aircraft/",
        aircraftData,
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}