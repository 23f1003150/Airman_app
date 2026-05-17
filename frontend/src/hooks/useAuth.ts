

export function saveUser(user: any) {

    localStorage.setItem(
        "airman_user",
        JSON.stringify(user)
    );
}


export function getUser() {

    const user = localStorage.getItem(
        "airman_user"
    );

    return user ? JSON.parse(user) : null;
}