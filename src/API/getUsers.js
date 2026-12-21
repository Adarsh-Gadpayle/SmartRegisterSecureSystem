const API = "http://localhost:7888";

export const getUsers = async (username, password) => {

    const token = btoa(`${username}:${password}`);

    const response = await fetch(`${API}/home`, {

        method: "GET",

        headers: {
            "Authorization": `Basic ${token}`,
            "Content-Type": "application/json"
        }

    });

    if (!response.ok) {

        if (response.status === 401) {
            throw new Error("Invalid username or password");
        }

        throw new Error("Unable to fetch users");

    }

    return await response.json();

};