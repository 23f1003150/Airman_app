import api from "./client";


export async function getTrainingProgress(
    sortieId: number
) {

    const response = await api.get(
        `/training-progress/${sortieId}`
    );

    return response.data;
}


export async function approveTraining(
    trainingId: number,
    user: any
) {

    return api.patch(
        `/training-progress/${trainingId}/approve`,
        {},
        {
            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}


export async function submitTraining(
    trainingData: any,
    user: any
) {

    return api.post(
        `/training-progress/`,
        {},
        {
            params: trainingData,

            headers: {
                "x-user-role": user.role,
                "x-user-id": user.id,
            }
        }
    );
}