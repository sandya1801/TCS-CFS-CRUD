import { useEffect, useState } from "react";
import { getUsers, type User } from "../services/userservice";

const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      setUsers(await getUsers());
    } catch (error) {
      setError("Unable to load users");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    getUsers()
      .then((data) => {
        if (isMounted) {
          setUsers(data);
        }
      })
      .catch((error) => {
        if (isMounted) {
          setError("Unable to load users");
        }
        console.error(error);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="flex justify-center p-8">
        <p className="text-gray-600">Loading users...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error}</p>

        <button
          onClick={fetchUsers}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        {/* ================= HEADER ================= */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Users List
            </h1>

            <p className="mt-1 text-gray-600">
              Manage your users
            </p>
          </div>

          <a
            href="/users/add"
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
          >
            + Add User
          </a>
        </div>

        {/* ================= TABLE ================= */}
        {users.length === 0 ? (
          <div className="rounded-lg bg-white p-8 text-center shadow">
            <p className="text-gray-500">
              No users found.
            </p>

            <a
              href="/users/add"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
            >
              Add First User
            </a>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse border border-gray-400 bg-white shadow-lg">

              {/* ================= TABLE HEADER ================= */}
              <thead>
                <tr className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">

                  {/* ID */}
                  <th className="w-20 border border-gray-300 px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white">
                    ID
                  </th>

                  {/* Name */}
                  <th className="w-64 border border-gray-300 px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-white">
                    Name
                  </th>

                  {/* Age */}
                  <th className="w-24 border border-gray-300 px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white">
                    Age
                  </th>

                  {/* City */}
                  <th className="w-52 border border-gray-300 px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-white">
                    City
                  </th>

                  {/* State */}
                  <th className="w-52 border border-gray-300 px-6 py-4 text-left text-sm font-bold uppercase tracking-wider text-white">
                    State
                  </th>

                  {/* Pincode */}
                  <th className="w-40 border border-gray-300 px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white">
                    Pincode
                  </th>
                </tr>
              </thead>

              {/* ================= TABLE BODY ================= */}
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`transition-colors duration-200 ${
                      index % 2 === 0
                        ? "bg-white hover:bg-indigo-50"
                        : "bg-gray-50 hover:bg-purple-50"
                    }`}
                  >

                    {/* ID */}
                    <td className="border border-gray-300 px-6 py-4 text-center align-middle">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                        {user.id}
                      </span>
                    </td>

                    {/* Name */}
                    <td className="border border-gray-300 px-6 py-4 align-middle">
                      <div className="flex items-center gap-3">

                        {/* Avatar */}
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 font-bold uppercase text-white shadow-sm">
                          {user.name.charAt(0)}
                        </div>

                        {/* Name */}
                        <span className="font-semibold text-gray-800">
                          {user.name}
                        </span>

                      </div>
                    </td>

                    {/* Age */}
                    <td className="border border-gray-300 px-6 py-4 text-center align-middle">
                      <span className="inline-flex min-w-[45px] justify-center rounded-full bg-blue-100 px-3 py-1.5 text-sm font-semibold text-blue-700">
                        {user.age}
                      </span>
                    </td>

                    {/* City */}
                    <td className="border border-gray-300 px-6 py-4 align-middle">
                      <span className="font-medium text-gray-700">
                        {user.city}
                      </span>
                    </td>

                    {/* State */}
                    <td className="border border-gray-300 px-6 py-4 align-middle">
                      <span className="inline-flex rounded-md bg-green-100 px-3 py-1.5 text-sm font-semibold text-green-700">
                        {user.state}
                      </span>
                    </td>

                    {/* Pincode */}
                    <td className="border border-gray-300 px-6 py-4 text-center align-middle">
                      <span className="inline-flex rounded-md bg-orange-100 px-4 py-1.5 font-mono text-sm font-semibold text-orange-700">
                        {user.pincode}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersList;