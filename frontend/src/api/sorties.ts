import api from "./client";


export async function getSorties() {

    const response = await api.get(
        "/sorties/"
    );

    return response.data;
}


export async function releaseSortie(
    sortieId: number,
    user: any
) {

    return api.patch(
        `/sorties/${sortieId}/release`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}


export async function markAirborne(
    sortieId: number,
    user: any
) {

    return api.patch(
        `/sorties/${sortieId}/airborne`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}


export async function markLanded(
    sortieId: number,
    user: any
) {

    return api.patch(
        `/sorties/${sortieId}/landed`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}

export async function createSortie(
    sortieData: any,
    user: any
) {

    return api.post(
        "/sorties/",
        sortieData,
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}