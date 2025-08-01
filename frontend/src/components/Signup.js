import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("tenant");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role, phoneNumber: phone, email })
    });
    if (!res.ok) {
      const err = await res.json();
      return alert(`Error: ${err.message}`);
    }
    const { role: newRole } = await res.json();
    alert("Signup successful");
    navigate(newRole === "owner" ? "/owner" : "/tenant");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
        <input className="w-full p-2 mb-3 border rounded" placeholder="Username" value={username}
          onChange={(e) => setUsername(e.target.value)} />
        <input className="w-full p-2 mb-3 border rounded" type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} />
        <select className="w-full p-2 mb-3 border rounded" value={role}
          onChange={(e) => setRole(e.target.value)}>
          <option value="tenant">Tenant</option>
          <option value="owner">Owner</option>
        </select>
        <input className="w-full p-2 mb-3 border rounded" placeholder="Phone Number" value={phone}
          onChange={(e) => setPhone(e.target.value)} />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} />
        <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">Sign Up</button>
      </form>
    </div>
  );
}
