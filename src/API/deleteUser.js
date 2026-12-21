const API = "http://localhost:7888";

export const deleteUser = async (id, username, password) => {

    const token = btoa(`${username}:${password}`);

    const response = await fetch(`${API}/delete/${id}`, {

        method: "DELETE",

        headers: {
            "Authorization": `Basic ${token}`
        }

    });

    if (!response.ok) {
        throw new Error("Unable to delete user");
    }

    return await response.text();

};