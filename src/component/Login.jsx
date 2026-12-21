import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { getUsers } from "../API/getUsers";  

import { LockKeyhole, User } from "lucide-react";


function Login() {

    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({

        username: "",
        password: ""

    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        setCredentials({

            ...credentials,

            [e.target.name]: e.target.value

        });

    };


    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            setError("");

            // Verify credentials through GET request

            await getUsers(

                credentials.username,

                credentials.password

            );


            // Store credentials for protected requests

            sessionStorage.setItem(

                "username",

                credentials.username

            );

            sessionStorage.setItem(

                "password",

                credentials.password

            );


            navigate("/dashboard");

        }

        catch (error) {

            setError(error.message);

        }

        finally {

            setLoading(false);

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-indigo-100 px-4">

            <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8 sm:p-10">


                <div className="flex justify-center mb-6">

                    <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl">

                        <LockKeyhole size={35} />

                    </div>

                </div>


                <h1 className="text-3xl font-bold text-center text-gray-800">

                    Welcome Back

                </h1>

                <p className="text-gray-500 text-center mt-2 mb-8">

                    Login to your account

                </p>


                {error && (

                    <div className="bg-red-100 text-red-600 p-3 rounded-xl text-center text-sm mb-5">

                        {error}

                    </div>

                )}


                <form onSubmit={handleLogin} className="space-y-5">


                    <div>

                        <label className="font-semibold text-gray-700 text-sm">

                            Username

                        </label>

                        <div className="relative mt-2">

                            <User className="absolute left-3 top-3 text-gray-400" size={20} />

                            <input

                                type="text"

                                name="username"

                                required

                                value={credentials.username}

                                onChange={handleChange}

                                placeholder="Enter username"

                                className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"

                            />

                        </div>

                    </div>


                    <div>

                        <label className="font-semibold text-gray-700 text-sm">

                            Password

                        </label>

                        <div className="relative mt-2">

                            <LockKeyhole className="absolute left-3 top-3 text-gray-400" size={20} />

                            <input

                                type="password"

                                name="password"

                                required

                                value={credentials.password}

                                onChange={handleChange}

                                placeholder="Enter password"

                                className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"

                            />

                        </div>

                    </div>


                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300"

                    >

                        {loading ? "Verifying..." : "Login"}

                    </button>


                </form>


                <p className="text-center text-gray-500 mt-7 text-sm">

                    Don't have an account?

                    <Link

                        to="/signup"

                        className="text-purple-600 font-bold ml-1 hover:underline"

                    >

                        Sign Up

                    </Link>

                </p>


            </div>

        </div>

    );

}

export default Login;