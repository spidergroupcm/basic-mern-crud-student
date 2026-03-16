import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const CreateNewUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

const API_URL = "http://localhost:8000/api";
const createUser = async (userData) => {
  const res = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};




  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await createUser(formData);
      
      // Matches the backend response: res.status(201).json({ message: "User created successfully." });
      if (response.message === "User created successfully.") {
        alert("Success!");
        navigate("/"); // Go back to the user list
      } else {
        // This handles "User already exists" or validation errors
        alert(response.message || response.errorMessage || "Something went wrong");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Could not connect to server");
    }
  };

  return (
    <main className="flex flex-col justify-center items-center p-5 bg-amber-300 h-screen">
      <form onSubmit={handleCreateUser} className='bg-green-100 p-5 rounded-lg w-full max-w-md shadow-xl'>
        <h2 className="text-2xl font-bold mb-4 text-center text-purple-800">Create User</h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 w-full border border-purple-300 rounded-md shadow-sm"
            placeholder="Enter Your Name"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 w-full border border-purple-300 rounded-md shadow-sm"
            placeholder="Enter Your Email"
            required
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="p-3 w-full border border-purple-300 rounded-md shadow-sm"
            placeholder="Enter Your Password"
            required
          />

          <button 
            type="submit" 
            className='bg-green-800 text-white px-5 py-2 rounded-lg w-full hover:bg-green-900 transition-colors font-bold'
          >
            Create New User
          </button>
          
          <button 
            type="button"
            onClick={() => navigate("/")}
            className='text-gray-600 text-sm w-full text-center hover:underline'
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
};

export default CreateNewUser;