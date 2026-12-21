import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { postUser } from "../API/postUser"; 

import { UserPlus, Lock, User } from "lucide-react";


function Signup() {

    const navigate = useNavigate();

    const [user, setUser] = useState({

        name: "",
        password: ""

    });

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        setUser({

            ...user,

            [e.target.name]: e.target.value

        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await postUser(user);

            setMessage("Registration successful!");

            setTimeout(() => {

                navigate("/login");

            }, 1000);

        }

        catch (error) {

            setMessage(error.message);

        }

        finally {

            setLoading(false);

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 px-4">

            <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8 sm:p-10">

                <div className="flex justify-center mb-6">

                    <div className="bg-indigo-100 text-indigo-600 p-4 rounded-2xl">

                        <UserPlus size={35} />

                    </div>

                </div>


                <h1 className="text-3xl font-bold text-center text-gray-800">

                    Create Account

                </h1>

                <p className="text-gray-500 text-center mt-2 mb-8">

                    Register to access UserHub

                </p>


                {message && (

                    <p className="text-center text-sm text-indigo-600 mb-4">

                        {message}

                    </p>

                )}


                <form onSubmit={handleSubmit} className="space-y-5">


                    <div>

                        <label className="font-semibold text-gray-700 text-sm">

                            Username

                        </label>

                        <div className="relative mt-2">

                            <User className="absolute left-3 top-3 text-gray-400" size={20} />

                            <input

                                type="text"

                                name="name"

                                required

                                minLength="3"

                                value={user.name}

                                onChange={handleChange}

                                placeholder="Enter username"

                                className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"

                            />

                        </div>

                    </div>


                    <div>

                        <label className="font-semibold text-gray-700 text-sm">

                            Password

                        </label>

                        <div className="relative mt-2">

                            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />

                            <input

                                type="password"

                                name="password"

                                required

                                minLength="6"

                                value={user.password}

                                onChange={handleChange}

                                placeholder="Create password"

                                className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"

                            />

                        </div>

                    </div>


                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300"

                    >

                        {loading ? "Creating Account..." : "Sign Up"}

                    </button>


                </form>


                <p className="text-center text-gray-500 mt-7 text-sm">

                    Already have an account?

                    <Link

                        to="/login"

                        className="text-indigo-600 font-bold ml-1 hover:underline"

                    >

                        Login

                    </Link>

                </p>


            </div>

        </div>

    );

}

export default Signup;