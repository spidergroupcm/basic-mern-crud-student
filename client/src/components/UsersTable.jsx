import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000/api";

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async (signal) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/getall`, { signal });
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      if (error.name !== "AbortError") console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal);
    return () => controller.abort();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
      if (res.ok) {
        setUsers((prev) => prev.filter((user) => user._id !== id));
      } else {
        alert("Failed to delete user from server.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error connecting to the server");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold text-center mb-6">User Management</h1>
        <button
          className="bg-yellow-400 mb-5 text-gray-800 px-6 py-2 font-bold rounded-lg hover:bg-yellow-500 shadow-md transition-all"
          onClick={() => navigate("/create-user")}
        >
          + Create New User
        </button>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="p-10 text-center text-gray-500 animate-pulse">Loading users...</p>
        ) : users.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-700">Name</th>
                <th className="px-6 py-4 font-semibold text-gray-700">Email</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-800 font-medium">{user.name}</td>
                  <td className="px-6 py-4 text-gray-500">{user.email}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-4">
                      <button
                        className="text-blue-600 font-medium hover:underline"
                        onClick={() => navigate(`/update/${user._id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600 font-medium hover:text-red-800"
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center p-10">
            <p className="text-gray-400">No users found in the database.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTable;