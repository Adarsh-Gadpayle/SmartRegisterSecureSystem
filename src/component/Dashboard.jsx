import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { getUsers } from "../API/getUsers";

import { deleteUser } from "../api/deleteUser";

import {
    Users,
    Trash2,
    RefreshCw,
    LogOut,
    UserCircle,
    ShieldCheck
} from "lucide-react";


function Dashboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    const username = sessionStorage.getItem("username");

    const password = sessionStorage.getItem("password");


    // GET ALL USERS

    const fetchUsers = async () => {

        try {

            setLoading(true);

            const data = await getUsers(username, password);

            setUsers(data);

        }

        catch (error) {

            setError(error.message);

            if (error.message === "Invalid username or password") {

                logout();

            }

        }

        finally {

            setLoading(false);

        }

    };


    // DELETE USER

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this user?"

        );

        if (!confirmDelete) return;


        try {

            await deleteUser(id, username, password);

            // Update UI without refreshing browser

            setUsers(previousUsers =>

                previousUsers.filter(user => user.id !== id)

            );

        }

        catch (error) {

            setError(error.message);

        }

    };


    // LOGOUT

    const logout = () => {

        sessionStorage.removeItem("username");

        sessionStorage.removeItem("password");

        navigate("/login");

    };


    // FETCH USERS WHEN DASHBOARD LOADS

    useEffect(() => {

        if (!username || !password) {

            navigate("/login");

            return;

        }

        fetchUsers();

    }, []);


    return (

        <div className="min-h-screen bg-slate-100">


            {/* NAVBAR */}

            <nav className="bg-slate-950 text-white shadow-lg">

                <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

                    <div className="flex items-center gap-3">

                        <div className="bg-indigo-600 p-2 rounded-xl">

                            <Users size={25} />

                        </div>

                        <div>

                            <h1 className="text-xl font-bold">

                                UserHub

                            </h1>

                            <p className="text-xs text-gray-400">

                                Management Dashboard

                            </p>

                        </div>

                    </div>


                    <button

                        onClick={logout}

                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl transition"

                    >

                        <LogOut size={18} />

                        Logout

                    </button>

                </div>

            </nav>



            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">


                {/* HEADER */}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">

                    <div>

                        <h2 className="text-3xl font-bold text-slate-800">

                            Dashboard

                        </h2>

                        <p className="text-slate-500 mt-2">

                            Welcome, {username}

                        </p>

                    </div>


                    <button

                        onClick={fetchUsers}

                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl shadow-md transition"

                    >

                        <RefreshCw size={18} />

                        Refresh Users

                    </button>

                </div>



                {/* STATISTICS */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">


                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500 text-sm">

                                    Total Registered Users

                                </p>

                                <h2 className="text-3xl font-bold mt-3 text-slate-800">

                                    {users.length}

                                </h2>

                            </div>

                            <div className="bg-indigo-100 text-indigo-600 p-4 rounded-xl">

                                <Users size={28} />

                            </div>

                        </div>

                    </div>


                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500 text-sm">

                                    Authentication

                                </p>

                                <h2 className="text-xl font-bold mt-3 text-green-600">

                                    Verified

                                </h2>

                            </div>

                            <div className="bg-green-100 text-green-600 p-4 rounded-xl">

                                <ShieldCheck size={28} />

                            </div>

                        </div>

                    </div>


                </div>



                {/* USER TABLE */}

                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">


                    <div className="p-6 border-b border-gray-200">

                        <h2 className="text-xl font-bold text-slate-800">

                            All Registered Users

                        </h2>

                        <p className="text-gray-500 text-sm mt-1">

                            Manage users stored in your database.

                        </p>

                    </div>



                    <div className="overflow-x-auto">


                        <table className="w-full text-left">


                            <thead className="bg-slate-50 text-gray-600 text-sm">

                                <tr>

                                    <th className="px-6 py-4">
                                        User ID
                                    </th>

                                    <th className="px-6 py-4">
                                        Username
                                    </th>

                                    <th className="px-6 py-4">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-right">
                                        Action
                                    </th>

                                </tr>

                            </thead>



                            <tbody className="divide-y divide-gray-100">


                                {loading ? (

                                    <tr>

                                        <td colSpan="4" className="text-center py-12 text-indigo-600">

                                            Loading users...

                                        </td>

                                    </tr>

                                ) : error ? (

                                    <tr>

                                        <td colSpan="4" className="text-center py-12 text-red-500">

                                            {error}

                                        </td>

                                    </tr>

                                ) : users.length === 0 ? (

                                    <tr>

                                        <td colSpan="4" className="text-center py-12 text-gray-500">

                                            No registered users found.

                                        </td>

                                    </tr>

                                ) : (

                                    users.map(user => (

                                        <tr

                                            key={user.id}

                                            className="hover:bg-slate-50 transition"

                                        >

                                            <td className="px-6 py-5 font-semibold text-gray-600">

                                                #{user.id}

                                            </td>


                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-3">

                                                    <UserCircle className="text-indigo-600" size={28} />

                                                    <span className="font-semibold text-slate-800">

                                                        {user.name}

                                                    </span>

                                                </div>

                                            </td>


                                            <td className="px-6 py-5">

                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">

                                                    Registered

                                                </span>

                                            </td>


                                            <td className="px-6 py-5 text-right">

                                                <button

                                                    onClick={() => handleDelete(user.id)}

                                                    className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-4 py-2 rounded-lg transition"

                                                >

                                                    <Trash2 size={16} />

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                )}


                            </tbody>

                        </table>

                    </div>

                </div>


            </main>


            <footer className="text-center text-gray-400 py-8 text-sm">

                UserHub | React + Spring Boot + MySQL

            </footer>


        </div>

    );

}

export default Dashboard;