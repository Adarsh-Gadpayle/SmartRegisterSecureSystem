const API = "http://localhost:7888";

export const postUser = async (user) => {

    const response = await fetch(`${API}/add`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return await response.json();

};